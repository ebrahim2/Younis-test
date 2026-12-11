package com.younis.radio

import android.Manifest
import android.annotation.SuppressLint
import android.app.Activity
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.content.pm.PackageManager
import android.hardware.Sensor
import android.hardware.SensorEvent
import android.hardware.SensorEventListener
import android.hardware.SensorManager
import android.bluetooth.BluetoothAdapter
import android.bluetooth.BluetoothDevice
import android.bluetooth.BluetoothManager
import android.location.Location
import android.location.LocationListener
import android.location.LocationManager
import android.os.VibrationEffect
import android.os.Vibrator
import android.os.VibratorManager
import android.view.WindowManager
import org.json.JSONArray
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.provider.Settings
import android.util.Base64
import android.view.View
import android.view.ViewGroup
import android.webkit.GeolocationPermissions
import android.webkit.JavascriptInterface
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import android.widget.Toast
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.core.app.ActivityCompat
import androidx.core.app.NotificationCompat
import androidx.core.content.ContextCompat
import androidx.core.content.FileProvider
import androidx.webkit.WebViewAssetLoader
import org.json.JSONObject
import java.io.File
import java.io.FileOutputStream
import java.net.HttpURLConnection
import java.net.URL

class MainActivity : AppCompatActivity(), SensorEventListener {

    companion object {
        const val BROADCAST_CMD = "com.younis.radio.HOST_CMD"
        const val PRAYER_CHANNEL_ID = "younis_prayer_persistent_v8"
        const val UPDATE_CHANNEL_ID = "younis_updates_v11"
        const val EXTRA_AUTO_UPDATE_URL = "auto_update_url"
        const val EXTRA_AUTO_UPDATE_TAG = "auto_update_tag"
        const val PRAYER_NOTIF_ID = 5102
        const val UPDATE_NOTIF_ID = 5103
        private const val REQ_PERMS = 5110
        private const val CURRENT_VERSION_NUM = 11.5
        private const val CURRENT_VERSION_CODE = 115
        private const val FRIDAY_NOTIF_ID = 5104
    }

    private lateinit var webView: WebView
    private var serviceStarted = false
    private var lastUpdateCheckMs = 0L
    private var pendingAutoUpdateUrl: String? = null
    private var pendingAutoUpdateTag: String? = null
    private var customVideoView: View? = null
    private var customViewCallback: WebChromeClient.CustomViewCallback? = null
    private var filePathCallback: ValueCallback<Array<Uri>>? = null

    // Native Android Qibla Compass Sensors (v10.3)
    private lateinit var sensorManager: SensorManager
    private var compassActive = false
    private var lastCompassEmitMs = 0L
    private val accelData = FloatArray(3)
    private val magnetData = FloatArray(3)
    private var hasAccel = false
    private var hasMagnet = false
    private val rotMatrix = FloatArray(9)
    private val orientVals = FloatArray(3)

    // v11.2 Native GPS Speedometer & Car Bluetooth Auto-Drive Detector
    private var locationManager: LocationManager? = null
    private var gpsSpeedActive = false
    private var lastGpsLoc: Location? = null
    private val gpsSpeedListener = object : LocationListener {
        override fun onLocationChanged(location: Location) {
            var mps = if (location.hasSpeed() && location.speed >= 0f) location.speed else 0f
            if (mps <= 0.1f && lastGpsLoc != null) {
                val dtSec = (location.time - lastGpsLoc!!.time) / 1000f
                if (dtSec in 0.5f..8f) {
                    val dist = lastGpsLoc!!.distanceTo(location)
                    if (dist > 2f && dist < 400f) mps = dist / dtSec
                }
            }
            lastGpsLoc = location
            val kmh = Math.round(mps * 3.6f)
            runOnUiThread {
                webView.evaluateJavascript("if (window.v10OnNativeSpeed) window.v10OnNativeSpeed($kmh);", null)
            }
        }
        override fun onProviderEnabled(provider: String) {}
        override fun onProviderDisabled(provider: String) {}
        @Deprecated("Deprecated in Android")
        override fun onStatusChanged(provider: String?, status: Int, extras: Bundle?) {}
    }

    private val btCarReceiver = object : BroadcastReceiver() {
        @SuppressLint("MissingPermission")
        override fun onReceive(context: Context?, intent: Intent?) {
            val savedCarBt = getSharedPreferences("younis_radio_prefs", Context.MODE_PRIVATE)
                .getString("car_bt_name", "")?.trim() ?: ""
            if (savedCarBt.isEmpty()) return
            val dev: BluetoothDevice? = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                intent?.getParcelableExtra(BluetoothDevice.EXTRA_DEVICE, BluetoothDevice::class.java)
            } else {
                @Suppress("DEPRECATION")
                intent?.getParcelableExtra(BluetoothDevice.EXTRA_DEVICE)
            }
            val name = try { dev?.name?.trim() ?: "" } catch (_: Exception) { "" }
            if (name.isEmpty() || !name.equals(savedCarBt, ignoreCase = true)) return
            val connected = intent?.action == BluetoothDevice.ACTION_ACL_CONNECTED
            runOnUiThread {
                webView.evaluateJavascript(
                    "if (window.v112OnCarBluetoothEvent) window.v112OnCarBluetoothEvent($connected, ${JSONObject.quote(name)});",
                    null
                )
            }
        }
    }

    private val fileChooserLauncher = registerForActivityResult(
        ActivityResultContracts.StartActivityForResult()
    ) { result ->
        val uris = if (result.resultCode == Activity.RESULT_OK && result.data?.data != null) arrayOf(result.data!!.data!!) else null
        filePathCallback?.onReceiveValue(uris)
        filePathCallback = null
    }

    private val cmdReceiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
            when (intent?.action) {
                BROADCAST_CMD -> intent.getStringExtra(RadioForegroundService.EXTRA_CMD)?.let { runJsCommand(it, null) }
                RadioForegroundService.ACTION_STATE_BROADCAST -> {
                    val playing = intent.getBooleanExtra(RadioForegroundService.EXTRA_PLAYING, false)
                    val buffering = intent.getBooleanExtra(RadioForegroundService.EXTRA_BUFFERING, false)
                    val posMs = intent.getLongExtra(RadioForegroundService.EXTRA_POS_MS, 0L)
                    val durMs = intent.getLongExtra(RadioForegroundService.EXTRA_DUR_MS, 0L)
                    runOnUiThread {
                        webView.evaluateJavascript("if (window.v10OnNativeAudioState) window.v10OnNativeAudioState($playing,$buffering,$posMs,$durMs);", null)
                    }
                }
                RadioForegroundService.ACTION_ERROR_BROADCAST -> {
                    val failedUrl = intent.getStringExtra(RadioForegroundService.EXTRA_URL) ?: ""
                    runOnUiThread {
                        webView.evaluateJavascript("if (window.v10OnNativeAudioError) window.v10OnNativeAudioError(${JSONObject.quote(failedUrl)});", null)
                    }
                }
            }
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        sensorManager = getSystemService(SENSOR_SERVICE) as SensorManager
        createNotificationChannels()
        requestRuntimePermissions()

        val assetLoader = WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()

        webView = WebView(this).apply {
            setBackgroundColor(android.graphics.Color.parseColor("#061314"))
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true
            settings.mediaPlaybackRequiresUserGesture = false
            settings.allowFileAccess = true
            settings.databaseEnabled = true
            settings.mixedContentMode = WebSettings.MIXED_CONTENT_ALWAYS_ALLOW
            settings.setGeolocationEnabled(true)

            addJavascriptInterface(AndroidJsBridge(), "AndroidBridge")

            webViewClient = object : WebViewClient() {
                override fun shouldInterceptRequest(view: WebView?, request: WebResourceRequest): WebResourceResponse? =
                    assetLoader.shouldInterceptRequest(request.url)

                override fun shouldOverrideUrlLoading(view: WebView?, request: WebResourceRequest): Boolean {
                    val url = request.url.toString()
                    if (url.startsWith("https://appassets.androidplatform.net/")) return false
                    if (url.contains("youtube.com/embed/")) return false
                    if (url.startsWith("http://") || url.startsWith("https://")) {
                        try { startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url))); return true } catch (_: Exception) {}
                    }
                    return false
                }
            }

            webChromeClient = object : WebChromeClient() {
                override fun onGeolocationPermissionsShowPrompt(origin: String?, callback: GeolocationPermissions.Callback?) {
                    callback?.invoke(origin, true, false)
                }

                override fun onShowFileChooser(webView: WebView?, filePathCallback: ValueCallback<Array<Uri>>?, fileChooserParams: FileChooserParams?): Boolean {
                    this@MainActivity.filePathCallback?.onReceiveValue(null)
                    this@MainActivity.filePathCallback = filePathCallback
                    val intent = Intent(Intent.ACTION_GET_CONTENT).apply { addCategory(Intent.CATEGORY_OPENABLE); type = "*/*" }
                    fileChooserLauncher.launch(Intent.createChooser(intent, "اختر ملفاً أو صورة خلفية"))
                    return true
                }

                override fun onShowCustomView(view: View?, callback: CustomViewCallback?) {
                    if (customVideoView != null) { callback?.onCustomViewHidden(); return }
                    customVideoView = view; customViewCallback = callback
                    (window.decorView as FrameLayout).addView(view, FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT))
                }

                override fun onHideCustomView() {
                    customVideoView?.let { (window.decorView as FrameLayout).removeView(it) }
                    customVideoView = null; customViewCallback?.onCustomViewHidden(); customViewCallback = null
                }
            }
        }

        setContentView(webView)
        val filter = IntentFilter().apply {
            addAction(BROADCAST_CMD)
            addAction(RadioForegroundService.ACTION_STATE_BROADCAST)
            addAction(RadioForegroundService.ACTION_ERROR_BROADCAST)
        }
        ContextCompat.registerReceiver(this, cmdReceiver, filter, ContextCompat.RECEIVER_NOT_EXPORTED)
        val btFilter = IntentFilter().apply {
            addAction(BluetoothDevice.ACTION_ACL_CONNECTED)
            addAction(BluetoothDevice.ACTION_ACL_DISCONNECTED)
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            registerReceiver(btCarReceiver, btFilter, Context.RECEIVER_EXPORTED)
        } else {
            registerReceiver(btCarReceiver, btFilter)
        }

        val metaPrefs = getSharedPreferences("younis_meta", Context.MODE_PRIVATE)
        if (metaPrefs.getInt("last_ver", 0) != CURRENT_VERSION_CODE) {
            try { webView.clearCache(true) } catch (_: Exception) {}
            metaPrefs.edit().putInt("last_ver", CURRENT_VERSION_CODE).apply()
        }
        webView.loadUrl("https://appassets.androidplatform.net/assets/www/index.html")

        // v11.3 Detect front camera cutout height (Honor 400 Pro / punch-hole) & pass to Mushaf Fullscreen CSS!
        window.decorView.setOnApplyWindowInsetsListener { v, insets ->
            val topCutoutPx = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                insets.displayCutout?.safeInsetTop ?: 0
            } else 0
            val density = resources.displayMetrics.density.coerceAtLeast(1f)
            val topDp = if (topCutoutPx > 0) Math.max(46, Math.round(topCutoutPx / density) + 8) else 0
            if (topDp > 0) {
                webView.postDelayed({
                    webView.evaluateJavascript("if (window.v113SetCutoutTop) window.v113SetCutoutTop($topDp);", null)
                }, 800L)
            }
            v.onApplyWindowInsets(insets)
        }
        checkGitHubUpdateInBackground(manual = false)
    }

    // --- Native Compass Sensor Callbacks ---
    private fun startNativeCompass(): Boolean {
        stopNativeCompass()
        val rotVec = sensorManager.getDefaultSensor(Sensor.TYPE_ROTATION_VECTOR)
        if (rotVec != null) {
            sensorManager.registerListener(this, rotVec, SensorManager.SENSOR_DELAY_UI)
            compassActive = true
            return true
        }
        val acc = sensorManager.getDefaultSensor(Sensor.TYPE_ACCELEROMETER)
        val mag = sensorManager.getDefaultSensor(Sensor.TYPE_MAGNETIC_FIELD)
        if (acc != null && mag != null) {
            hasAccel = false; hasMagnet = false
            sensorManager.registerListener(this, acc, SensorManager.SENSOR_DELAY_UI)
            sensorManager.registerListener(this, mag, SensorManager.SENSOR_DELAY_UI)
            compassActive = true
            return true
        }
        return false
    }

    private fun stopNativeCompass() {
        if (compassActive) {
            try { sensorManager.unregisterListener(this) } catch (_: Exception) {}
            compassActive = false
        }
    }

    @SuppressLint("MissingPermission")
    private fun startNativeGpsSpeedInternal(): Boolean {
        val hasFine = ContextCompat.checkSelfPermission(this, Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED
        val hasCoarse = ContextCompat.checkSelfPermission(this, Manifest.permission.ACCESS_COARSE_LOCATION) == PackageManager.PERMISSION_GRANTED
        if (!hasFine && !hasCoarse) {
            runOnUiThread {
                ActivityCompat.requestPermissions(
                    this,
                    arrayOf(Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION),
                    REQ_PERMS
                )
                Toast.makeText(this, "اسمح بصلاحية الموقع الدقيق (GPS) لقياس سرعة السيارة", Toast.LENGTH_LONG).show()
            }
            return false
        }
        return try {
            if (locationManager == null) locationManager = getSystemService(Context.LOCATION_SERVICE) as LocationManager
            val lm = locationManager ?: return false
            lm.removeUpdates(gpsSpeedListener)
            lastGpsLoc = null
            var started = false
            runOnUiThread {
                try {
                    if (lm.isProviderEnabled(LocationManager.GPS_PROVIDER)) {
                        lm.requestLocationUpdates(LocationManager.GPS_PROVIDER, 1000L, 0f, gpsSpeedListener, mainLooper)
                        started = true
                    }
                    if (lm.isProviderEnabled(LocationManager.NETWORK_PROVIDER)) {
                        lm.requestLocationUpdates(LocationManager.NETWORK_PROVIDER, 2500L, 0f, gpsSpeedListener, mainLooper)
                        started = true
                    }
                } catch (_: Exception) {}
            }
            gpsSpeedActive = true
            true
        } catch (_: Exception) {
            false
        }
    }

    private fun stopNativeGpsSpeedInternal() {
        gpsSpeedActive = false
        lastGpsLoc = null
        try { locationManager?.removeUpdates(gpsSpeedListener) } catch (_: Exception) {}
    }

    override fun onSensorChanged(event: SensorEvent) {
        if (!compassActive) return
        val now = System.currentTimeMillis()
        var azimuthDeg: Float? = null

        when (event.sensor.type) {
            Sensor.TYPE_ROTATION_VECTOR -> {
                SensorManager.getRotationMatrixFromVector(rotMatrix, event.values)
                SensorManager.getOrientation(rotMatrix, orientVals)
                azimuthDeg = ((Math.toDegrees(orientVals[0].toDouble()).toFloat()) + 360f) % 360f
            }
            Sensor.TYPE_ACCELEROMETER -> {
                System.arraycopy(event.values, 0, accelData, 0, 3)
                hasAccel = true
            }
            Sensor.TYPE_MAGNETIC_FIELD -> {
                System.arraycopy(event.values, 0, magnetData, 0, 3)
                hasMagnet = true
            }
        }

        if (azimuthDeg == null && hasAccel && hasMagnet) {
            if (SensorManager.getRotationMatrix(rotMatrix, null, accelData, magnetData)) {
                SensorManager.getOrientation(rotMatrix, orientVals)
                azimuthDeg = ((Math.toDegrees(orientVals[0].toDouble()).toFloat()) + 360f) % 360f
            }
        }

        if (azimuthDeg != null && now - lastCompassEmitMs >= 65L) {
            lastCompassEmitMs = now
            val deg = azimuthDeg
            runOnUiThread {
                webView.evaluateJavascript("if (window.v10OnNativeCompassHeading) window.v10OnNativeCompassHeading($deg);", null)
            }
        }
    }

    override fun onAccuracyChanged(sensor: Sensor?, accuracy: Int) {}

    override fun onResume() {
        super.onResume()
        val now = System.currentTimeMillis()
        if (now - lastUpdateCheckMs > 2 * 60 * 60 * 1000L) {
            checkGitHubUpdateInBackground(manual = false)
        }
        handleUpdateIntent(intent)
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        handleUpdateIntent(intent)
    }

    private fun handleUpdateIntent(inIntent: Intent?) {
        val u = inIntent?.getStringExtra(EXTRA_AUTO_UPDATE_URL) ?: return
        val t = inIntent.getStringExtra(EXTRA_AUTO_UPDATE_TAG) ?: "latest"
        inIntent.removeExtra(EXTRA_AUTO_UPDATE_URL)
        inIntent.removeExtra(EXTRA_AUTO_UPDATE_TAG)
        startInAppApkDownload(u, t)
    }

    override fun onPause() {
        stopNativeCompass()
        super.onPause()
    }

    private fun createNotificationChannels() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val nm = getSystemService(NotificationManager::class.java)
            nm.createNotificationChannel(NotificationChannel(PRAYER_CHANNEL_ID, "مواقيت الصلاة الدائمة (العداد التنازلي)", NotificationManager.IMPORTANCE_LOW).apply { setShowBadge(false) })
            nm.createNotificationChannel(NotificationChannel(UPDATE_CHANNEL_ID, "تحديثات يونس راديو (مهمة)", NotificationManager.IMPORTANCE_HIGH).apply { enableVibration(true) })
        }
    }

    private fun fetchLatestReleaseTagDualSource(): String {
        // Source 1: Direct GitHub /releases/latest HTTP 302 redirect (ZERO API Rate Limit 403!)
        try {
            val conn = URL("https://github.com/ebrahim2/Younis-test/releases/latest").openConnection() as HttpURLConnection
            conn.instanceFollowRedirects = false
            conn.connectTimeout = 9000
            conn.readTimeout = 9000
            conn.setRequestProperty("User-Agent", "YounisRadioAndroid/11.5")
            val code = conn.responseCode
            val loc = conn.getHeaderField("Location") ?: ""
            conn.disconnect()
            if (code in 301..308 && loc.contains("/tag/")) {
                val tag = loc.substringAfterLast("/tag/").substringBefore("?").trim()
                if (tag.isNotBlank()) return tag
            }
        } catch (_: Exception) {}

        // Source 2: GitHub REST API fallback
        try {
            val conn = URL("https://api.github.com/repos/ebrahim2/Younis-test/releases/latest").openConnection() as HttpURLConnection
            conn.connectTimeout = 9000
            conn.readTimeout = 9000
            conn.setRequestProperty("User-Agent", "YounisRadioAndroid/11.5")
            if (conn.responseCode == 200) {
                val body = conn.inputStream.bufferedReader().use { it.readText() }
                conn.disconnect()
                val tag = JSONObject(body).optString("tag_name", "").trim()
                if (tag.isNotBlank()) return tag
            }
        } catch (_: Exception) {}
        return ""
    }

    private fun checkGitHubUpdateInBackground(manual: Boolean = false) {
        lastUpdateCheckMs = System.currentTimeMillis()
        Thread {
            try {
                if (!manual) Thread.sleep(3500L)
                val tag = fetchLatestReleaseTagDualSource()
                val num = tag.replace("v", "", ignoreCase = true).toDoubleOrNull() ?: 0.0
                if (num > CURRENT_VERSION_NUM) {
                    val apkUrl = "https://github.com/ebrahim2/Younis-test/releases/latest/download/Younis-Radio-Android.apk"
                    runOnUiThread {
                        postUpdateNotification(tag, apkUrl)
                        webView.evaluateJavascript(
                            "if (window.v10ShowUpdateBanner) window.v10ShowUpdateBanner(${JSONObject.quote(tag)}, ${JSONObject.quote(apkUrl)}, ${JSONObject.quote("🚀 تحديث جديد متاح ليونس راديو ($tag)!")});",
                            null
                        )
                        if (FloatingIslandService.isRunning) {
                            val bSvc = Intent(this, FloatingIslandService::class.java).apply {
                                action = FloatingIslandService.ACTION_EVENT
                                putExtra(FloatingIslandService.EXTRA_EVENT_KIND, "update")
                                putExtra(FloatingIslandService.EXTRA_EVENT_TITLE, "🚀 تحديث جديد ليونس راديو $tag")
                                putExtra(FloatingIslandService.EXTRA_EVENT_BODY, "اضغط لتحميل أحدث نسخة APK مباشرة")
                                putExtra(FloatingIslandService.EXTRA_EVENT_URL, apkUrl)
                            }
                            try { startService(bSvc) } catch (_: Exception) {}
                        }
                    }
                } else if (manual) {
                    runOnUiThread {
                        Toast.makeText(this, "✅ أنت تستخدم أحدث إصدار حالياً (v$CURRENT_VERSION_NUM)", Toast.LENGTH_SHORT).show()
                    }
                }
            } catch (_: Exception) {
                if (manual) {
                    runOnUiThread {
                        Toast.makeText(this, "تعذّر فحص التحديثات — تأكد من الاتصال بالإنترنت", Toast.LENGTH_SHORT).show()
                    }
                }
            }
        }.start()
    }

    private fun postUpdateNotification(tag: String, apkUrl: String) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU &&
            ContextCompat.checkSelfPermission(this, Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED
        ) return
        // Tapping notification opens MainActivity and launches In-App APK Downloader directly!
        val tapIntent = Intent(this, MainActivity::class.java).apply {
            flags = Intent.FLAG_ACTIVITY_SINGLE_TOP or Intent.FLAG_ACTIVITY_CLEAR_TOP
            putExtra(EXTRA_AUTO_UPDATE_URL, apkUrl)
            putExtra(EXTRA_AUTO_UPDATE_TAG, tag)
        }
        val dlPi = PendingIntent.getActivity(this, 25, tapIntent, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
        val notif = NotificationCompat.Builder(this, UPDATE_CHANNEL_ID)
            .setSmallIcon(R.mipmap.ic_launcher)
            .setContentTitle("🚀 تحديث جديد ليونس راديو ($tag)")
            .setContentText("اضغط هنا للتحميل والتثبيت المباشر داخل التطبيق")
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setDefaults(NotificationCompat.DEFAULT_ALL)
            .setAutoCancel(true)
            .setContentIntent(dlPi)
            .build()
        getSystemService(NotificationManager::class.java).notify(UPDATE_NOTIF_ID, notif)
    }

    private fun postPersistentPrayerNotification(city: String, hijri: String, greg: String, prayerName: String, prayerTime: String, nextEpochMs: Long) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU &&
            ContextCompat.checkSelfPermission(this, Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED
        ) return
        val openPi = PendingIntent.getActivity(this, 10, Intent(this, MainActivity::class.java).apply { flags = Intent.FLAG_ACTIVITY_SINGLE_TOP or Intent.FLAG_ACTIVITY_CLEAR_TOP }, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
        val refreshLocPi = PendingIntent.getService(this, 11, Intent(this, RadioForegroundService::class.java).apply { action = RadioForegroundService.ACTION_CMD; putExtra(RadioForegroundService.EXTRA_CMD, "refreshLocation") }, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
        val datePart = listOf(hijri, greg).filter { it.isNotBlank() }.joinToString(" • ")
        val builder = NotificationCompat.Builder(this, PRAYER_CHANNEL_ID)
            .setSmallIcon(R.mipmap.ic_launcher).setSubText("يونس راديو")
            .setContentTitle(if (datePart.isNotBlank()) "$city | $datePart" else city)
            .setContentText("$prayerName، $prayerTime")
            .setContentIntent(openPi).setOngoing(true).setSilent(true).setOnlyAlertOnce(true)
            .setPriority(NotificationCompat.PRIORITY_LOW).setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
            .addAction(0, "افتح يونس راديو", openPi).addAction(0, "تحديث الموقع", refreshLocPi)
        if (nextEpochMs > System.currentTimeMillis()) builder.setWhen(nextEpochMs).setShowWhen(true).setUsesChronometer(true).setChronometerCountDown(true)
        getSystemService(NotificationManager::class.java).notify(PRAYER_NOTIF_ID, builder.build())
    }

    private fun requestRuntimePermissions() {
        val needed = mutableListOf<String>()
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU && ContextCompat.checkSelfPermission(this, Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) needed.add(Manifest.permission.POST_NOTIFICATIONS)
        if (ContextCompat.checkSelfPermission(this, Manifest.permission.ACCESS_COARSE_LOCATION) != PackageManager.PERMISSION_GRANTED) needed.add(Manifest.permission.ACCESS_COARSE_LOCATION)
        if (ContextCompat.checkSelfPermission(this, Manifest.permission.ACCESS_FINE_LOCATION) != PackageManager.PERMISSION_GRANTED) needed.add(Manifest.permission.ACCESS_FINE_LOCATION)
        if (needed.isNotEmpty()) ActivityCompat.requestPermissions(this, needed.toTypedArray(), REQ_PERMS)
    }

    private fun runJsCommand(cmd: String, value: String?) {
        runOnUiThread {
            val arg = if (value == null) "null" else JSONObject.quote(value)
            webView.evaluateJavascript("if (window.younisHostCommand) window.younisHostCommand(${JSONObject.quote(cmd)}, $arg);", null)
        }
    }

    inner class AndroidJsBridge {
        @JavascriptInterface
        fun exoPlayWithVol(url: String, title: String, subtitle: String, isLive: Boolean, startMs: Long, vol: Float) {
            serviceStarted = true
            val svc = Intent(this@MainActivity, RadioForegroundService::class.java).apply {
                action = RadioForegroundService.ACTION_EXO_PLAY
                putExtra(RadioForegroundService.EXTRA_URL, url)
                putExtra(RadioForegroundService.EXTRA_STATION, title)
                putExtra(RadioForegroundService.EXTRA_STATUS, subtitle)
                putExtra(RadioForegroundService.EXTRA_IS_LIVE, isLive)
                putExtra(RadioForegroundService.EXTRA_START_MS, startMs)
                putExtra(RadioForegroundService.EXTRA_VOL, vol)
            }
            ContextCompat.startForegroundService(this@MainActivity, svc)
        }

        @JavascriptInterface
        fun exoPlay(url: String, title: String, subtitle: String, isLive: Boolean, startMs: Long) {
            exoPlayWithVol(url, title, subtitle, isLive, startMs, 0.9f)
        }

        @JavascriptInterface fun exoPause() { try { startService(Intent(this@MainActivity, RadioForegroundService::class.java).setAction(RadioForegroundService.ACTION_EXO_PAUSE)) } catch (_: Exception) {} }
        @JavascriptInterface fun exoResume() { try { ContextCompat.startForegroundService(this@MainActivity, Intent(this@MainActivity, RadioForegroundService::class.java).setAction(RadioForegroundService.ACTION_EXO_RESUME)) } catch (_: Exception) {} }
        @JavascriptInterface fun exoSeek(ms: Long) { try { startService(Intent(this@MainActivity, RadioForegroundService::class.java).apply { action = RadioForegroundService.ACTION_EXO_SEEK; putExtra(RadioForegroundService.EXTRA_SEEK_MS, ms) }) } catch (_: Exception) {} }
        @JavascriptInterface fun exoSetVolume(vol: Float) { try { startService(Intent(this@MainActivity, RadioForegroundService::class.java).apply { action = RadioForegroundService.ACTION_EXO_VOL; putExtra(RadioForegroundService.EXTRA_VOL, vol) }) } catch (_: Exception) {} }

        @JavascriptInterface
        fun startCompass(): Boolean {
            var ok = false
            val latch = java.util.concurrent.CountDownLatch(1)
            runOnUiThread {
                ok = startNativeCompass()
                latch.countDown()
            }
            try { latch.await(500, java.util.concurrent.TimeUnit.MILLISECONDS) } catch (_: Exception) {}
            return ok
        }

        @JavascriptInterface
        fun stopCompass() {
            runOnUiThread { stopNativeCompass() }
        }

        @JavascriptInterface
        fun onStateUpdate(jsonStr: String) {
            try {
                val obj = JSONObject(jsonStr)
                if (FloatingIslandService.isRunning) {
                    val bSvc = Intent(this@MainActivity, FloatingIslandService::class.java).apply {
                        action = FloatingIslandService.ACTION_STATE
                        putExtra(FloatingIslandService.EXTRA_STATION, obj.optString("name", "يونس راديو"))
                        putExtra(FloatingIslandService.EXTRA_PRAYER, obj.optString("nextPrayerShort", ""))
                        putExtra(FloatingIslandService.EXTRA_PLAYING, obj.optBoolean("isPlaying", false))
                    }
                    startService(bSvc)
                }
            } catch (_: Exception) {}
        }

        @JavascriptInterface
        fun notifyIslandEvent(kind: String, title: String, body: String, url: String) {
            if (!FloatingIslandService.isRunning) return
            try {
                startService(Intent(this@MainActivity, FloatingIslandService::class.java).apply {
                    action = FloatingIslandService.ACTION_EVENT
                    putExtra(FloatingIslandService.EXTRA_EVENT_KIND, kind); putExtra(FloatingIslandService.EXTRA_EVENT_TITLE, title)
                    putExtra(FloatingIslandService.EXTRA_EVENT_BODY, body); putExtra(FloatingIslandService.EXTRA_EVENT_URL, url)
                })
            } catch (_: Exception) {}
        }

        @JavascriptInterface fun isIslandRunning(): Boolean = FloatingIslandService.isRunning

        @JavascriptInterface
        fun updateIslandTheme(bgHex: String, cardHex: String, accentHex: String, goldHex: String, textHex: String, isLight: Boolean) {
            getSharedPreferences("younis_island_v111", Context.MODE_PRIVATE).edit()
                .putString("theme_bg", bgHex)
                .putString("theme_accent", accentHex)
                .putString("theme_gold", goldHex)
                .putString("theme_text", textHex)
                .putBoolean("theme_is_light", isLight)
                .apply()
            if (!FloatingIslandService.isRunning) return
            try {
                startService(Intent(this@MainActivity, FloatingIslandService::class.java).apply {
                    action = FloatingIslandService.ACTION_THEME
                    putExtra(FloatingIslandService.EXTRA_BG, bgHex)
                    putExtra(FloatingIslandService.EXTRA_CARD, cardHex)
                    putExtra(FloatingIslandService.EXTRA_ACCENT, accentHex)
                    putExtra(FloatingIslandService.EXTRA_GOLD, goldHex)
                    putExtra(FloatingIslandService.EXTRA_TEXT, textHex)
                    putExtra(FloatingIslandService.EXTRA_IS_LIGHT, isLight)
                })
            } catch (_: Exception) {}
        }

        @JavascriptInterface
        fun setIslandOpacity(pct: Int) {
            val safe = pct.coerceIn(20, 100)
            getSharedPreferences("younis_island_v111", Context.MODE_PRIVATE).edit().putInt("ghost_opacity", safe).apply()
            if (!FloatingIslandService.isRunning) return
            try {
                startService(Intent(this@MainActivity, FloatingIslandService::class.java).apply {
                    action = FloatingIslandService.ACTION_OPACITY
                    putExtra(FloatingIslandService.EXTRA_OPACITY_PCT, safe)
                })
            } catch (_: Exception) {}
        }

        @JavascriptInterface
        fun cycleIslandDock() {
            if (!FloatingIslandService.isRunning) {
                runOnUiThread { Toast.makeText(this@MainActivity, "فعّل الجزيرة العائمة أولاً لتغيير موضعها", Toast.LENGTH_SHORT).show() }
                return
            }
            try {
                startService(Intent(this@MainActivity, FloatingIslandService::class.java).setAction(FloatingIslandService.ACTION_DOCK))
            } catch (_: Exception) {}
        }

        @JavascriptInterface
        fun startNativeGpsSpeed(): Boolean = startNativeGpsSpeedInternal()

        @JavascriptInterface
        fun stopNativeGpsSpeed() { stopNativeGpsSpeedInternal() }

        @JavascriptInterface
        fun vibrateQiblaAlign() {
            try {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                    val vm = getSystemService(Context.VIBRATOR_MANAGER_SERVICE) as VibratorManager
                    vm.defaultVibrator.vibrate(VibrationEffect.createWaveform(longArrayOf(0, 45, 70, 55), -1))
                } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                    @Suppress("DEPRECATION")
                    val v = getSystemService(Context.VIBRATOR_SERVICE) as Vibrator
                    v.vibrate(VibrationEffect.createWaveform(longArrayOf(0, 45, 70, 55), -1))
                } else {
                    @Suppress("DEPRECATION")
                    val v = getSystemService(Context.VIBRATOR_SERVICE) as Vibrator
                    @Suppress("DEPRECATION")
                    v.vibrate(longArrayOf(0, 45, 70, 55), -1)
                }
            } catch (_: Exception) {}
        }

        @JavascriptInterface
        fun setKeepScreenOn(enable: Boolean) {
            runOnUiThread {
                if (enable) window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
                else window.clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
            }
        }

        @JavascriptInterface
        fun setAutoResumeAfterVideo(enabled: Boolean) {
            getSharedPreferences("younis_radio_prefs", Context.MODE_PRIVATE).edit()
                .putBoolean("auto_resume_social", enabled).apply()
            try {
                startService(Intent(this@MainActivity, RadioForegroundService::class.java).apply {
                    action = RadioForegroundService.ACTION_SET_AUTO_RESUME
                    putExtra(RadioForegroundService.EXTRA_AUTO_RESUME, enabled)
                })
            } catch (_: Exception) {}
        }

        @JavascriptInterface
        @SuppressLint("MissingPermission")
        fun getPairedBluetoothDevices(): String {
            val arr = JSONArray()
            try {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S &&
                    ContextCompat.checkSelfPermission(this@MainActivity, Manifest.permission.BLUETOOTH_CONNECT) != PackageManager.PERMISSION_GRANTED
                ) {
                    runOnUiThread {
                        ActivityCompat.requestPermissions(this@MainActivity, arrayOf(Manifest.permission.BLUETOOTH_CONNECT), REQ_PERMS)
                    }
                    return "[]"
                }
                val bm = getSystemService(Context.BLUETOOTH_SERVICE) as? BluetoothManager
                val adapter: BluetoothAdapter? = bm?.adapter
                adapter?.bondedDevices?.forEach { dev ->
                    dev.name?.takeIf { it.isNotBlank() }?.let { arr.put(it) }
                }
            } catch (_: Exception) {}
            return arr.toString()
        }

        @JavascriptInterface
        fun setCarBluetoothDevice(name: String) {
            getSharedPreferences("younis_radio_prefs", Context.MODE_PRIVATE).edit()
                .putString("car_bt_name", name.trim()).apply()
        }

        @JavascriptInterface
        fun openNotificationListenerSettings() {
            runOnUiThread {
                try {
                    startActivity(Intent(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS))
                    Toast.makeText(this@MainActivity, "فعّل «إشعارات جزيرة يونس راديو» لتظهر إشعارات التطبيقات بالجزيرة", Toast.LENGTH_LONG).show()
                } catch (_: Exception) {
                    Toast.makeText(this@MainActivity, "افتح الإعدادات ← الإشعارات ← الوصول للإشعارات", Toast.LENGTH_LONG).show()
                }
            }
        }

        @JavascriptInterface
        fun postFridayNotification(title: String, body: String) {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU &&
                ContextCompat.checkSelfPermission(this@MainActivity, Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED
            ) return
            val openPi = PendingIntent.getActivity(
                this@MainActivity, 30,
                Intent(this@MainActivity, MainActivity::class.java).apply { flags = Intent.FLAG_ACTIVITY_SINGLE_TOP or Intent.FLAG_ACTIVITY_CLEAR_TOP },
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            )
            val notif = NotificationCompat.Builder(this@MainActivity, UPDATE_CHANNEL_ID)
                .setSmallIcon(R.mipmap.ic_launcher)
                .setContentTitle(title)
                .setContentText(body)
                .setStyle(NotificationCompat.BigTextStyle().bigText(body))
                .setAutoCancel(true)
                .setContentIntent(openPi)
                .build()
            getSystemService(NotificationManager::class.java).notify(FRIDAY_NOTIF_ID, notif)
        }

        @JavascriptInterface
        fun checkUpdateNow() {
            checkGitHubUpdateInBackground(manual = true)
        }

        @JavascriptInterface
        fun downloadAndInstallUpdate(apkUrl: String, versionTag: String) {
            startInAppApkDownload(apkUrl, versionTag)
        }

        @JavascriptInterface
        fun updatePrayerNotification(jsonStr: String) {
            try {
                val obj = JSONObject(jsonStr)
                postPersistentPrayerNotification(obj.optString("city", "أبها"), obj.optString("hijri", ""), obj.optString("greg", ""), obj.optString("prayerName", "الصلاة"), obj.optString("prayerTime", ""), obj.optLong("nextEpochMs", 0L))
            } catch (_: Exception) {}
        }

        @JavascriptInterface fun shareText(text: String) { runOnUiThread { try { startActivity(Intent.createChooser(Intent(Intent.ACTION_SEND).apply { type = "text/plain"; putExtra(Intent.EXTRA_TEXT, text) }, "مشاركة عبر")) } catch (_: Exception) {} } }

        @JavascriptInterface
        fun shareImageBase64(base64Png: String, caption: String) {
            runOnUiThread {
                try {
                    val dir = File(cacheDir, "shared_cards").apply { if (!exists()) mkdirs() }
                    val file = File(dir, "younis_share_card.png").apply { FileOutputStream(this).use { it.write(Base64.decode(base64Png, Base64.DEFAULT)) } }
                    val uri = FileProvider.getUriForFile(this@MainActivity, "${packageName}.fileprovider", file)
                    startActivity(Intent.createChooser(Intent(Intent.ACTION_SEND).apply {
                        type = "image/png"; putExtra(Intent.EXTRA_STREAM, uri)
                        if (caption.isNotBlank()) putExtra(Intent.EXTRA_TEXT, caption)
                        addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                    }, "مشاركة البطاقة عبر"))
                } catch (_: Exception) { Toast.makeText(this@MainActivity, "تعذر مشاركة البطاقة حالياً", Toast.LENGTH_SHORT).show() }
            }
        }

        @JavascriptInterface fun openAppInfoSettings() { runOnUiThread { try { startActivity(Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:$packageName"))) } catch (_: Exception) {} } }
        @JavascriptInterface fun openOverlaySettings() { runOnUiThread { if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) try { startActivity(Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION, Uri.parse("package:$packageName"))) } catch (_: Exception) {} } }

        @JavascriptInterface
        fun toggleFloatingBubble() {
            runOnUiThread {
                if (FloatingIslandService.isRunning) { stopService(Intent(this@MainActivity, FloatingIslandService::class.java)); Toast.makeText(this@MainActivity, "تم إخفاء الجزيرة العائمة", Toast.LENGTH_SHORT).show(); return@runOnUiThread }
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M && !Settings.canDrawOverlays(this@MainActivity)) {
                    webView.evaluateJavascript("if (window.v10OpenAndroidPermGuide) window.v10OpenAndroidPermGuide();", null)
                    return@runOnUiThread
                }
                startService(Intent(this@MainActivity, FloatingIslandService::class.java))
                Toast.makeText(this@MainActivity, "تم تفعيل الجزيرة الذكية العائمة 🫧", Toast.LENGTH_SHORT).show()
            }
        }
    }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        webView.evaluateJavascript("window.v8HandleAndroidBack ? window.v8HandleAndroidBack() : false;") { result -> if (result != "true") moveTaskToBack(true) }
    }

    private fun startInAppApkDownload(apkUrl: String, versionTag: String) {
            Thread {
                try {
                    emitUpdateProgress(2, "⏳ جاري الاتصال بخادم التحديث...")
                    val dir = File(cacheDir, "updates").apply { if (!exists()) mkdirs() }
                    val apkFile = File(dir, "younis-update.apk")
                    if (apkFile.exists()) apkFile.delete()

                    // Follow GitHub Release redirects reliably
                    var currentUrl = apkUrl
                    var conn: HttpURLConnection? = null
                    for (hop in 0..6) {
                        val c = URL(currentUrl).openConnection() as HttpURLConnection
                        c.instanceFollowRedirects = false
                        c.connectTimeout = 15000
                        c.readTimeout = 30000
                        c.setRequestProperty("User-Agent", "YounisRadioAndroid/11.5")
                        val code = c.responseCode
                        if (code in 301..308) {
                            val loc = c.getHeaderField("Location") ?: break
                            currentUrl = URL(URL(currentUrl), loc).toString()
                            c.disconnect()
                        } else {
                            conn = c
                            break
                        }
                    }

                    val activeConn = conn ?: throw Exception("Connection failed")
                    if (activeConn.responseCode !in 200..299) throw Exception("HTTP ${activeConn.responseCode}")
                    val totalBytes = activeConn.contentLengthLong
                    var downloaded = 0L
                    var lastPct = -1

                    activeConn.inputStream.use { input ->
                        FileOutputStream(apkFile).use { out ->
                            val buf = ByteArray(16384)
                            while (true) {
                                val read = input.read(buf)
                                if (read <= 0) break
                                out.write(buf, 0, read)
                                downloaded += read
                                val pct = if (totalBytes > 0L) ((downloaded * 100L) / totalBytes).toInt().coerceIn(1, 99) else 50
                                if (pct != lastPct) {
                                    lastPct = pct
                                    emitUpdateProgress(pct, "⬇️ جاري تحميل التحديث ($versionTag)... $pct%")
                                }
                            }
                            out.flush()
                        }
                    }
                    activeConn.disconnect()

                    if (!apkFile.exists() || apkFile.length() < 100_000L) throw Exception("Incomplete APK")
                    emitUpdateProgress(100, "✅ اكتمل التحميل — جاري فتح شاشة التثبيت...")

                    runOnUiThread {
                        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && !packageManager.canRequestPackageInstalls()) {
                            Toast.makeText(this, "فعّل السماح بتثبيت التحديثات لـ يونس راديو ثم ارجع واضغط تثبيت الآن", Toast.LENGTH_LONG).show()
                            try {
                                startActivity(Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:$packageName")))
                            } catch (_: Exception) {}
                            return@runOnUiThread
                        }
                        launchApkInstaller(apkFile)
                    }
                } catch (_: Exception) {
                    emitUpdateProgress(-1, "تعذّر إكمال التحميل التلقائي — جاري الفتح عبر المتصفح")
                    runOnUiThread {
                        try { startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(apkUrl))) } catch (_: Exception) {}
                    }
                }
            }.start()
        }


    private fun emitUpdateProgress(pct: Int, msg: String) {
        runOnUiThread {
            webView.evaluateJavascript("if (window.v10OnUpdateProgress) window.v10OnUpdateProgress($pct, ${JSONObject.quote(msg)});", null)
        }
    }

    private fun launchApkInstaller(apkFile: File) {
        try {
            val uri = FileProvider.getUriForFile(this, "${packageName}.fileprovider", apkFile)
            val installIntent = Intent(Intent.ACTION_VIEW).apply {
                setDataAndType(uri, "application/vnd.android.package-archive")
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_GRANT_READ_URI_PERMISSION)
            }
            startActivity(installIntent)
        } catch (_: Exception) {
            Toast.makeText(this, "تعذّر فتح شاشة التثبيت تلقائياً", Toast.LENGTH_SHORT).show()
        }
    }

    override fun onDestroy() {
        stopNativeCompass()
        stopNativeGpsSpeedInternal()
        try { unregisterReceiver(cmdReceiver) } catch (_: Exception) {}
        try { unregisterReceiver(btCarReceiver) } catch (_: Exception) {}
        super.onDestroy()
    }
}
