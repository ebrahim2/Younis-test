package com.younis.radio

import android.app.Service
import android.content.ClipData
import android.content.ClipboardManager
import android.content.BroadcastReceiver
import android.content.Context
import android.content.IntentFilter
import android.content.Intent
import android.graphics.Color
import android.graphics.PixelFormat
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.net.Uri
import android.os.Build
import android.os.Handler
import android.os.IBinder
import android.os.Looper
import android.text.TextUtils
import android.util.TypedValue
import android.view.Gravity
import android.view.MotionEvent
import android.view.View
import android.view.WindowManager
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.TextView
import android.widget.Toast
import org.json.JSONArray
import kotlin.math.abs
import kotlin.random.Random

class FloatingIslandService : Service() {

    companion object {
        @Volatile
        var isRunning = false
        const val ACTION_STATE = "com.younis.radio.BUBBLE_STATE"
        const val ACTION_EVENT = "com.younis.radio.BUBBLE_EVENT"
        const val ACTION_THEME = "com.younis.radio.BUBBLE_THEME"
        const val ACTION_OPACITY = "com.younis.radio.BUBBLE_OPACITY"
        const val ACTION_DOCK = "com.younis.radio.BUBBLE_DOCK"

        const val EXTRA_STATION = "station"
        const val EXTRA_PRAYER = "prayer"
        const val EXTRA_PLAYING = "playing"
        const val EXTRA_EVENT_KIND = "event_kind"
        const val EXTRA_EVENT_TITLE = "event_title"
        const val EXTRA_EVENT_BODY = "event_body"
        const val EXTRA_EVENT_URL = "event_url"
        const val EXTRA_EVENT_PKG = "event_pkg"

        const val EXTRA_BG = "theme_bg"
        const val EXTRA_CARD = "theme_card"
        const val EXTRA_ACCENT = "theme_accent"
        const val EXTRA_GOLD = "theme_gold"
        const val EXTRA_TEXT = "theme_text"
        const val EXTRA_IS_LIGHT = "theme_is_light"
        const val EXTRA_OPACITY_PCT = "opacity_pct"
    }

    private data class ZikrItem(val tag: String, val ref: String, val text: String)

    private lateinit var wm: WindowManager
    private lateinit var params: WindowManager.LayoutParams
    private var rootView: LinearLayout? = null
    private var compactPill: LinearLayout? = null
    private var compactLogo: ImageView? = null
    private var eqRow: LinearLayout? = null
    private var expandedBox: LinearLayout? = null
    private var spiritualBox: LinearLayout? = null

    private var txtStation: TextView? = null
    private var txtSub: TextView? = null
    private var txtPrayer: TextView? = null
    private var btnPlayImg: ImageView? = null
    private var eqBar1: View? = null
    private var eqBar2: View? = null
    private var eqBar3: View? = null

    // Inline Quick Tasbih & Settings inside Expanded Island
    private var tasbihPanel: LinearLayout? = null
    private var tasbihBtn: TextView? = null
    private var intervalChip: TextView? = null
    private var dockChip: TextView? = null
    private var opacityChip: TextView? = null
    private var tasbihCount = 0
    private var tasbihOpen = false

    // Spiritual / Device Alert Card Views
    private var spTagTv: TextView? = null
    private var spRefTv: TextView? = null
    private var spBodyTv: TextView? = null
    private var spReadBtn: TextView? = null
    private var spNextBtn: TextView? = null
    private var spOpenAppBtn: TextView? = null
    private var activeEventUrl: String = ""
    private var activeEventPkg: String = ""
    private var currentZikrText: String = ""

    // Dynamic Theme Palette (Synced with 22 App Themes!)
    private var themeBgHex = "#051A18"
    private var themeAccentHex = "#34D399"
    private var themeGoldHex = "#F59E0B"
    private var themeTextHex = "#FFFFFF"
    private var themeIsLight = false

    // Dock Position (top / bottom / left / right) & Ghost Opacity
    private var dockEdge = "left"
    private var ghostOpacityPct = 40

    private var isExpanded = false
    private var isPlaying = false
    private val mainHandler = Handler(Looper.getMainLooper())
    private val reminders = mutableListOf<ZikrItem>()
    private val intervalOptionsMin = intArrayOf(15, 30, 60, 5, 0)
    private val opacitySteps = intArrayOf(25, 40, 65, 95)
    private var intervalIdx = 0

    private val prefs by lazy { getSharedPreferences("younis_island_v111", Context.MODE_PRIVATE) }

    private val waveRunnable = object : Runnable {
        override fun run() {
            if (compactPill?.visibility == View.VISIBLE) {
                val h1 = if (isPlaying) dp(Random.nextInt(5, 14)) else dp(4)
                val h2 = if (isPlaying) dp(Random.nextInt(7, 17)) else dp(6)
                val h3 = if (isPlaying) dp(Random.nextInt(5, 13)) else dp(4)
                setBarHeight(eqBar1, h1)
                setBarHeight(eqBar2, h2)
                setBarHeight(eqBar3, h3)
            }
            mainHandler.postDelayed(this, 240L)
        }
    }

    private val autoReminderRunnable = object : Runnable {
        override fun run() {
            val mins = intervalOptionsMin[intervalIdx]
            if (mins > 0 && reminders.isNotEmpty() && !isExpanded) {
                showRandomZikrCard()
            }
            scheduleNextReminder()
        }
    }

    private val autoHideCardRunnable = Runnable {
        dismissSpiritualCard()
    }

    override fun onCreate() {
        try {
            val f = IntentFilter().apply {
                addAction(Intent.ACTION_SCREEN_OFF)
                addAction(Intent.ACTION_SCREEN_ON)
            }
            val rx = object : BroadcastReceiver() {
                override fun onReceive(ctx: Context?, intent: Intent?) {
                    when (intent?.action) {
                        Intent.ACTION_SCREEN_OFF -> {
                            try {
                                isExpanded = false
                                rootView?.alpha = 0f
                                rootView?.visibility = View.GONE
                            } catch (_: Exception) {}
                        }
                        Intent.ACTION_SCREEN_ON -> {
                            try {
                                rootView?.visibility = View.VISIBLE
                                rootView?.alpha = getTargetAlpha()
                            } catch (_: Exception) {}
                        }
                    }
                }
            }
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                registerReceiver(rx, f, Context.RECEIVER_NOT_EXPORTED)
            } else {
                registerReceiver(rx, f)
            }
        } catch (_: Exception) {}

        super.onCreate()
        isRunning = true
        wm = getSystemService(WINDOW_SERVICE) as WindowManager
        tasbihCount = prefs.getInt("tasbih_count", 0)
        intervalIdx = prefs.getInt("interval_idx", 0).coerceIn(0, intervalOptionsMin.lastIndex)
        dockEdge = prefs.getString("dock_edge", "left") ?: "left"
        ghostOpacityPct = prefs.getInt("ghost_opacity", 40).coerceIn(20, 100)
        themeBgHex = prefs.getString("theme_bg", "#051A18") ?: "#051A18"
        themeAccentHex = prefs.getString("theme_accent", "#34D399") ?: "#34D399"
        themeGoldHex = prefs.getString("theme_gold", "#F59E0B") ?: "#F59E0B"
        themeTextHex = prefs.getString("theme_text", "#FFFFFF") ?: "#FFFFFF"
        themeIsLight = prefs.getBoolean("theme_is_light", false)

        loadRemindersFromAssets()

        val overlayType = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY
        } else {
            @Suppress("DEPRECATION")
            WindowManager.LayoutParams.TYPE_PHONE
        }

        params = WindowManager.LayoutParams(
            WindowManager.LayoutParams.WRAP_CONTENT,
            WindowManager.LayoutParams.WRAP_CONTENT,
            overlayType,
            WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE,
            PixelFormat.TRANSLUCENT
        )

        buildViews()
        applyDockLayout(compactOnly = true)
        applyThemeColors()
        applyCurrentAlpha()

        try {
            wm.addView(rootView, params)
            mainHandler.post(waveRunnable)
            scheduleNextReminder()
        } catch (_: Exception) {
            stopSelf()
        }
    }

    private fun loadRemindersFromAssets() {
        try {
            val raw = assets.open("reminders.json").bufferedReader().use { it.readText() }
            val arr = JSONArray(raw)
            for (i in 0 until arr.length()) {
                val obj = arr.getJSONObject(i)
                val txt = obj.optString("text", "").trim()
                if (txt.isNotEmpty()) {
                    reminders.add(
                        ZikrItem(
                            tag = obj.optString("tag", "ذكر الله"),
                            ref = obj.optString("ref", "يونس راديو"),
                            text = txt
                        )
                    )
                }
            }
        } catch (_: Exception) {}
        if (reminders.isEmpty()) {
            reminders.add(ZikrItem("آية قرآنية", "سورة الرعد • 28", "﴿ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ ﴾"))
            reminders.add(ZikrItem("الصلاة على النبي ﷺ", "كفاية الهم ومغفرة الذنب", "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ"))
        }
    }

    private fun scheduleNextReminder() {
        mainHandler.removeCallbacks(autoReminderRunnable)
        val mins = intervalOptionsMin[intervalIdx]
        if (mins > 0) {
            mainHandler.postDelayed(autoReminderRunnable, mins * 60_000L)
        }
    }

    private fun dp(v: Int): Int = TypedValue.applyDimension(
        TypedValue.COMPLEX_UNIT_DIP, v.toFloat(), resources.displayMetrics
    ).toInt()

    private fun parseColorSafe(hex: String, fallback: Int): Int {
        return try { Color.parseColor(hex) } catch (_: Exception) { fallback }
    }

    private fun withAlpha(color: Int, alpha: Int): Int {
        return Color.argb(alpha.coerceIn(0, 255), Color.red(color), Color.green(color), Color.blue(color))
    }

    private fun setBarHeight(view: View?, hPx: Int) {
        val lp = view?.layoutParams ?: return
        if (lp.height != hPx) {
            lp.height = hPx
            view.layoutParams = lp
        }
    }

    private fun safeUpdateLayout() {
        rootView?.let { try { wm.updateViewLayout(it, params) } catch (_: Exception) {} }
    }

    private fun sendCmd(cmd: String) {
        val i = Intent(MainActivity.BROADCAST_CMD).setPackage(packageName)
        i.putExtra(RadioForegroundService.EXTRA_CMD, cmd)
        sendBroadcast(i)
    }

    private fun themedGlassBg(radiusDp: Int, fillAlpha: Int, strokeColor: Int): GradientDrawable {
        val bg = parseColorSafe(themeBgHex, Color.parseColor("#051A18"))
        return GradientDrawable().apply {
            setColor(withAlpha(bg, fillAlpha))
            cornerRadius = dp(radiusDp).toFloat()
            setStroke(dp(1), strokeColor)
        }
    }

    private fun applyThemeColors() {
        val acc = parseColorSafe(themeAccentHex, Color.parseColor("#34D399"))
        val gld = parseColorSafe(themeGoldHex, Color.parseColor("#F59E0B"))
        val txt = parseColorSafe(themeTextHex, if (themeIsLight) Color.parseColor("#0F172A") else Color.WHITE)
        val subTxt = if (themeIsLight) Color.parseColor("#334155") else Color.parseColor("#A7F3D0")

        compactPill?.background = themedGlassBg(22, 232, withAlpha(acc, 165))
        expandedBox?.background = themedGlassBg(24, 244, withAlpha(acc, 165))
        spiritualBox?.background = themedGlassBg(22, 246, withAlpha(gld, 200))
        tasbihPanel?.background = themedGlassBg(14, 210, withAlpha(gld, 140))

        (eqBar1?.background as? GradientDrawable)?.setColor(acc)
        (eqBar2?.background as? GradientDrawable)?.setColor(gld)
        (eqBar3?.background as? GradientDrawable)?.setColor(acc)
        (btnPlayImg?.background as? GradientDrawable)?.setColor(acc)

        txtStation?.setTextColor(txt)
        txtSub?.setTextColor(subTxt)
        txtPrayer?.setTextColor(if (themeIsLight) parseColorSafe("#B45309", gld) else Color.parseColor("#FDE68A"))
        spBodyTv?.setTextColor(txt)
        spTagTv?.setTextColor(if (themeIsLight) parseColorSafe("#92400E", gld) else Color.parseColor("#FDE68A"))
    }

    private fun applyCurrentAlpha() {
        val isIdleCompact = !isExpanded && spiritualBox?.visibility != View.VISIBLE
        rootView?.alpha = if (isIdleCompact) (ghostOpacityPct / 100f).coerceIn(0.2f, 1f) else 1f
    }

    private fun formatDockLabel(): String = when (dockEdge) {
        "top" -> "📌 أعلى"
        "bottom" -> "📌 أسفل"
        "right" -> "📌 يمين"
        else -> "📌 يسار"
    }

    private fun applyDockLayout(compactOnly: Boolean = false) {
        val isHoriz = (dockEdge == "top" || dockEdge == "bottom")
        compactPill?.orientation = if (isHoriz) LinearLayout.HORIZONTAL else LinearLayout.VERTICAL
        compactPill?.gravity = Gravity.CENTER

        if (isHoriz) {
            compactPill?.setPadding(dp(12), dp(6), dp(12), dp(6))
            (compactLogo?.layoutParams as? LinearLayout.LayoutParams)?.apply {
                width = dp(26); height = dp(26); marginEnd = dp(8); bottomMargin = 0
            }
            (eqRow?.layoutParams as? LinearLayout.LayoutParams)?.apply {
                topMargin = 0; marginEnd = dp(8)
            }
            (txtPrayer?.layoutParams as? LinearLayout.LayoutParams)?.apply {
                width = LinearLayout.LayoutParams.WRAP_CONTENT
                topMargin = 0
            }
            txtPrayer?.maxWidth = dp(90)
        } else {
            compactPill?.setPadding(dp(8), dp(9), dp(8), dp(9))
            (compactLogo?.layoutParams as? LinearLayout.LayoutParams)?.apply {
                width = dp(34); height = dp(34); marginEnd = 0; bottomMargin = 0
            }
            (eqRow?.layoutParams as? LinearLayout.LayoutParams)?.apply {
                topMargin = dp(5); marginEnd = 0
            }
            (txtPrayer?.layoutParams as? LinearLayout.LayoutParams)?.apply {
                width = dp(50)
                topMargin = dp(4)
            }
        }
        compactLogo?.requestLayout()
        eqRow?.requestLayout()
        txtPrayer?.requestLayout()

        when (dockEdge) {
            "top" -> {
                params.gravity = Gravity.TOP or Gravity.CENTER_HORIZONTAL
                params.x = 0
                params.y = dp(14)
            }
            "bottom" -> {
                params.gravity = Gravity.BOTTOM or Gravity.CENTER_HORIZONTAL
                params.x = 0
                params.y = dp(24)
            }
            "right" -> {
                params.gravity = Gravity.TOP or Gravity.END
                params.x = dp(6)
                if (compactOnly) params.y = dp(120)
            }
            else -> {
                params.gravity = Gravity.TOP or Gravity.START
                params.x = dp(6)
                if (compactOnly) params.y = dp(120)
            }
        }
        dockChip?.text = formatDockLabel()
        safeUpdateLayout()
    }

    private fun makeVectorBtn(resId: Int, bgHex: String, sizeDp: Int = 38, onClick: () -> Unit): ImageView {
        return ImageView(this).apply {
            setImageResource(resId)
            val pad = dp(9)
            setPadding(pad, pad, pad, pad)
            background = GradientDrawable().apply {
                shape = GradientDrawable.OVAL
                setColor(Color.parseColor(bgHex))
                setStroke(dp(1), Color.parseColor("#2AFFFFFF"))
            }
            layoutParams = LinearLayout.LayoutParams(dp(sizeDp), dp(sizeDp)).apply {
                setMargins(dp(4), 0, dp(4), 0)
            }
            setOnClickListener { onClick() }
        }
    }

    private fun makeChip(label: String, fillHex: String = "#22FFFFFF", textHex: String = "#F8FAFC", onClick: () -> Unit): TextView {
        return TextView(this).apply {
            text = label
            textSize = 11f
            setTypeface(null, Typeface.BOLD)
            setTextColor(Color.parseColor(textHex))
            gravity = Gravity.CENTER
            setPadding(dp(9), dp(5), dp(9), dp(5))
            background = GradientDrawable().apply {
                setColor(Color.parseColor(fillHex))
                cornerRadius = dp(99).toFloat()
                setStroke(dp(1), Color.parseColor("#33FFFFFF"))
            }
            layoutParams = LinearLayout.LayoutParams(LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT).apply {
                marginEnd = dp(5)
            }
            setOnClickListener { onClick() }
        }
    }

    private fun buildViews() {
        rootView = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            layoutDirection = View.LAYOUT_DIRECTION_RTL
        }

        // ==================== 1. SLEEK COMPACT GLASS PILL (HORIZONTAL ON TOP/BOTTOM, VERTICAL ON SIDES) ====================
        compactPill = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER
            elevation = dp(10).toFloat()
        }

        compactLogo = ImageView(this).apply {
            setImageResource(R.mipmap.ic_launcher_round)
            layoutParams = LinearLayout.LayoutParams(dp(34), dp(34))
        }

        eqRow = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.BOTTOM or Gravity.CENTER_HORIZONTAL
            layoutParams = LinearLayout.LayoutParams(LinearLayout.LayoutParams.WRAP_CONTENT, dp(16))
        }
        fun makeBar(hex: String): View = View(this).apply {
            background = GradientDrawable().apply {
                setColor(Color.parseColor(hex))
                cornerRadius = dp(2).toFloat()
            }
            layoutParams = LinearLayout.LayoutParams(dp(3), dp(6)).apply { setMargins(dp(2), 0, dp(2), 0) }
        }
        eqBar1 = makeBar("#34D399")
        eqBar2 = makeBar("#F59E0B")
        eqBar3 = makeBar("#34D399")
        eqRow?.addView(eqBar1); eqRow?.addView(eqBar2); eqRow?.addView(eqBar3)

        txtPrayer = TextView(this).apply {
            text = "راديو"
            textSize = 10f
            setTypeface(null, Typeface.BOLD)
            setTextColor(Color.parseColor("#FDE68A"))
            gravity = Gravity.CENTER
            maxLines = 1
            ellipsize = TextUtils.TruncateAt.END
            layoutParams = LinearLayout.LayoutParams(dp(50), LinearLayout.LayoutParams.WRAP_CONTENT)
        }
        compactPill?.addView(compactLogo)
        compactPill?.addView(eqRow)
        compactPill?.addView(txtPrayer)

        // Smooth drag + tap to expand + horizontal swipe next/prev
        var initX = 0; var initY = 0; var downX = 0f; var downY = 0f; var dragged = false
        compactPill?.setOnTouchListener { _, ev ->
            when (ev.action) {
                MotionEvent.ACTION_DOWN -> {
                    initX = params.x; initY = params.y; downX = ev.rawX; downY = ev.rawY; dragged = false; true
                }
                MotionEvent.ACTION_MOVE -> {
                    val dx = (ev.rawX - downX).toInt()
                    val dy = (ev.rawY - downY).toInt()
                    if (abs(dx) > dp(6) || abs(dy) > dp(6)) {
                        dragged = true
                        if (dockEdge == "right") params.x = (initX - dx).coerceAtLeast(0)
                        else if (dockEdge == "left") params.x = (initX + dx).coerceAtLeast(0)
                        if (dockEdge == "bottom") params.y = (initY - dy).coerceAtLeast(dp(12))
                        else params.y = (initY + dy).coerceAtLeast(dp(12))
                        safeUpdateLayout()
                    }
                    true
                }
                MotionEvent.ACTION_UP -> {
                    val dx = ev.rawX - downX
                    val dy = ev.rawY - downY
                    if (!dragged) {
                        toggleExpand(true)
                    } else if (abs(dx) > dp(65) && abs(dy) < dp(35)) {
                        sendCmd(if (dx > 0) "next" else "prev")
                        params.x = initX; params.y = initY
                        safeUpdateLayout()
                    }
                    true
                }
                else -> false
            }
        }

        // ==================== 2. EXPANDED INTERACTIVE GLASS ISLAND PRO ====================
        expandedBox = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(14), dp(12), dp(14), dp(12))
            elevation = dp(14).toFloat()
            visibility = View.GONE
            layoutParams = LinearLayout.LayoutParams(dp(312), LinearLayout.LayoutParams.WRAP_CONTENT)
        }

        val headRow = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            layoutParams = LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT).apply {
                bottomMargin = dp(10)
            }
        }
        val expLogo = ImageView(this).apply {
            setImageResource(R.mipmap.ic_launcher_round)
            layoutParams = LinearLayout.LayoutParams(dp(36), dp(36)).apply { marginEnd = dp(10) }
        }
        val titleCol = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            layoutParams = LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f)
        }
        txtStation = TextView(this).apply {
            text = "يونس راديو"
            textSize = 13.5f
            setTypeface(null, Typeface.BOLD)
            setTextColor(Color.WHITE)
            maxLines = 1
            ellipsize = TextUtils.TruncateAt.END
        }
        txtSub = TextView(this).apply {
            text = "الجزيرة الذكية التفاعلية"
            textSize = 10.5f
            setTextColor(Color.parseColor("#A7F3D0"))
            maxLines = 1
            ellipsize = TextUtils.TruncateAt.END
        }
        titleCol.addView(txtStation); titleCol.addView(txtSub)

        val closeExpandBtn = makeVectorBtn(R.drawable.ic_island_close, "#28EF4444", 32) { toggleExpand(false) }
        headRow.addView(expLogo); headRow.addView(titleCol); headRow.addView(closeExpandBtn)
        expandedBox?.addView(headRow)

        val ctrlRow = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER
            layoutParams = LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT).apply {
                bottomMargin = dp(10)
            }
        }
        ctrlRow.addView(makeVectorBtn(R.drawable.ic_island_prev, "#1EFFFFFF", 38) { sendCmd("prev") })
        btnPlayImg = makeVectorBtn(R.drawable.ic_island_play, "#34D399", 46) { sendCmd("toggle") }
        ctrlRow.addView(btnPlayImg)
        ctrlRow.addView(makeVectorBtn(R.drawable.ic_island_next, "#1EFFFFFF", 38) { sendCmd("next") })
        ctrlRow.addView(makeVectorBtn(R.drawable.ic_island_tasbih, "#26F59E0B", 38) {
            tasbihOpen = !tasbihOpen
            tasbihPanel?.visibility = if (tasbihOpen) View.VISIBLE else View.GONE
            safeUpdateLayout()
        })
        ctrlRow.addView(makeVectorBtn(R.drawable.ic_island_sparkles, "#2610B981", 38) {
            toggleExpand(false)
            showRandomZikrCard()
        })
        ctrlRow.addView(makeVectorBtn(R.drawable.ic_island_open, "#1EFFFFFF", 38) {
            toggleExpand(false)
            openMainApp()
        })
        expandedBox?.addView(ctrlRow)

        tasbihPanel = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            visibility = View.GONE
            setPadding(dp(10), dp(8), dp(10), dp(8))
            layoutParams = LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT).apply {
                bottomMargin = dp(8)
            }
        }
        tasbihBtn = TextView(this).apply {
            text = "سبحان الله وبحمده  •  $tasbihCount"
            textSize = 12.5f
            setTypeface(null, Typeface.BOLD)
            setTextColor(Color.parseColor("#FEF08A"))
            gravity = Gravity.CENTER
            layoutParams = LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f)
            setOnClickListener {
                tasbihCount++
                prefs.edit().putInt("tasbih_count", tasbihCount).apply()
                text = "سبحان الله وبحمده  •  $tasbihCount"
            }
        }
        val resetT = makeChip("تصفير", "#26EF4444", "#FECACA") {
            tasbihCount = 0
            prefs.edit().putInt("tasbih_count", 0).apply()
            tasbihBtn?.text = "سبحان الله وبحمده  •  0"
        }
        tasbihPanel?.addView(tasbihBtn); tasbihPanel?.addView(resetT)
        expandedBox?.addView(tasbihPanel)

        // Utility Row 1: Dock (4 Edges) + Opacity + Reminder Frequency + Hide
        val footRow = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER
        }
        dockChip = makeChip(formatDockLabel(), "#22FFFFFF", "#F8FAFC") {
            cycleDockEdge()
        }
        opacityChip = makeChip("شفافية $ghostOpacityPct%", "#22FFFFFF", "#FDE68A") {
            val nextIdx = (opacitySteps.indexOfFirst { it > ghostOpacityPct }.takeIf { it >= 0 } ?: 0)
            ghostOpacityPct = opacitySteps[nextIdx]
            prefs.edit().putInt("ghost_opacity", ghostOpacityPct).apply()
            opacityChip?.text = "شفافية $ghostOpacityPct%"
            Toast.makeText(this, "شفافية الجزيرة أثناء السكون: $ghostOpacityPct%", Toast.LENGTH_SHORT).show()
        }
        intervalChip = makeChip(formatIntervalLabel(), "#2210B981", "#A7F3D0") {
            intervalIdx = (intervalIdx + 1) % intervalOptionsMin.size
            prefs.edit().putInt("interval_idx", intervalIdx).apply()
            intervalChip?.text = formatIntervalLabel()
            scheduleNextReminder()
        }
        val hideChip = makeChip("إخفاء", "#24EF4444", "#FECACA") { stopSelf() }
        footRow.addView(dockChip); footRow.addView(opacityChip); footRow.addView(intervalChip); footRow.addView(hideChip)
        expandedBox?.addView(footRow)

        // ==================== 3. SPIRITUAL REMINDER & DEVICE NOTIFICATION CARD ====================
        spiritualBox = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(15), dp(13), dp(15), dp(13))
            elevation = dp(16).toFloat()
            visibility = View.GONE
            layoutParams = LinearLayout.LayoutParams(dp(320), LinearLayout.LayoutParams.WRAP_CONTENT)
        }

        val spHead = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            layoutParams = LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT).apply {
                bottomMargin = dp(8)
            }
        }
        spTagTv = TextView(this).apply {
            text = "آية وذِكر"
            textSize = 11.5f
            setTypeface(null, Typeface.BOLD)
            setTextColor(Color.parseColor("#FDE68A"))
            setPadding(dp(10), dp(3), dp(10), dp(3))
            background = GradientDrawable().apply {
                setColor(Color.parseColor("#33F59E0B"))
                cornerRadius = dp(99).toFloat()
            }
        }
        spRefTv = TextView(this).apply {
            text = ""
            textSize = 10.5f
            setTextColor(Color.parseColor("#94A3B8"))
            gravity = Gravity.END
            layoutParams = LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f)
        }
        spHead.addView(spTagTv); spHead.addView(spRefTv)

        spBodyTv = TextView(this).apply {
            text = ""
            textSize = 15f
            setTypeface(null, Typeface.BOLD)
            setTextColor(Color.parseColor("#FEFCE8"))
            gravity = Gravity.CENTER
            setLineSpacing(dp(4).toFloat(), 1f)
            setPadding(dp(4), dp(4), dp(4), dp(10))
            setOnClickListener {
                if (activeEventUrl.startsWith("http")) {
                    try { startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(activeEventUrl)).apply { flags = Intent.FLAG_ACTIVITY_NEW_TASK }) } catch (_: Exception) {}
                    dismissSpiritualCard()
                } else if (activeEventPkg.isNotBlank()) {
                    launchExternalApp(activeEventPkg)
                    dismissSpiritualCard()
                }
            }
        }

        val spBtns = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER
        }
        spReadBtn = makeChip("✓ قرأتها", "#0F9B6E", "#FFFFFF") {
            dismissSpiritualCard()
        }
        spOpenAppBtn = makeChip("فتح التطبيق", "#2638BDF8", "#E0F2FE") {
            if (activeEventPkg.isNotBlank()) launchExternalApp(activeEventPkg)
            dismissSpiritualCard()
        }.apply { visibility = View.GONE }

        spNextBtn = makeChip("التالي", "#22FFFFFF", "#F8FAFC") { showRandomZikrCard() }
        val spCopyBtn = makeChip("نسخ", "#22FFFFFF", "#F8FAFC") {
            if (currentZikrText.isNotEmpty()) {
                val cm = getSystemService(CLIPBOARD_SERVICE) as ClipboardManager
                cm.setPrimaryClip(ClipData.newPlainText("YounisRadioZikr", currentZikrText))
                Toast.makeText(this, "تم النسخ إلى الحافظة", Toast.LENGTH_SHORT).show()
                dismissSpiritualCard()
            }
        }
        val spCloseBtn = makeChip("✕", "#2CEF4444", "#FECACA") { dismissSpiritualCard() }
        spBtns.addView(spReadBtn); spBtns.addView(spOpenAppBtn); spBtns.addView(spNextBtn); spBtns.addView(spCopyBtn); spBtns.addView(spCloseBtn)

        spiritualBox?.addView(spHead)
        spiritualBox?.addView(spBodyTv)
        spiritualBox?.addView(spBtns)

        rootView?.addView(compactPill)
        rootView?.addView(expandedBox)
        rootView?.addView(spiritualBox)
    }

    private fun launchExternalApp(pkg: String) {
        try {
            val launch = packageManager.getLaunchIntentForPackage(pkg)
            if (launch != null) {
                launch.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                startActivity(launch)
            }
        } catch (_: Exception) {}
    }

    private fun cycleDockEdge() {
        dockEdge = when (dockEdge) {
            "left" -> "right"
            "right" -> "top"
            "top" -> "bottom"
            else -> "left"
        }
        prefs.edit().putString("dock_edge", dockEdge).apply()
        applyDockLayout(compactOnly = false)
    }

    private fun formatIntervalLabel(): String {
        val m = intervalOptionsMin[intervalIdx]
        return if (m == 0) "أذكار: إيقاف" else "كل $m د"
    }

    private fun toggleExpand(expand: Boolean) {
        isExpanded = expand
        mainHandler.removeCallbacks(autoHideCardRunnable)
        spiritualBox?.visibility = View.GONE
        compactPill?.visibility = if (expand) View.GONE else View.VISIBLE
        expandedBox?.visibility = if (expand) View.VISIBLE else View.GONE
        applyCurrentAlpha()
        safeUpdateLayout()
    }

    private fun dismissSpiritualCard() {
        mainHandler.removeCallbacks(autoHideCardRunnable)
        spiritualBox?.visibility = View.GONE
        expandedBox?.visibility = View.GONE
        isExpanded = false
        activeEventUrl = ""
        activeEventPkg = ""
        compactPill?.visibility = View.VISIBLE
        applyCurrentAlpha()
        safeUpdateLayout()
    }

    private fun showRandomZikrCard() {
        if (reminders.isEmpty()) return
        val item = reminders[Random.nextInt(reminders.size)]
        showCard(item.tag, item.ref, item.text, parseColorSafe(themeGoldHex, Color.parseColor("#F59E0B")), "", "", 11_000L, isAppNotif = false)
    }

    private fun showCard(tag: String, ref: String, body: String, borderColor: Int, url: String, pkg: String, autoHideMs: Long, isAppNotif: Boolean) {
        activeEventUrl = url
        activeEventPkg = pkg
        currentZikrText = body
        spTagTv?.text = tag
        spRefTv?.text = ref
        spBodyTv?.text = body
        spOpenAppBtn?.visibility = if (isAppNotif && pkg.isNotBlank()) View.VISIBLE else View.GONE
        spNextBtn?.visibility = if (isAppNotif) View.GONE else View.VISIBLE
        spReadBtn?.text = if (url.startsWith("http")) "فتح التحديث" else "✓ قرأتها"
        spReadBtn?.setOnClickListener {
            if (activeEventUrl.startsWith("http")) {
                try { startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(activeEventUrl)).apply { flags = Intent.FLAG_ACTIVITY_NEW_TASK }) } catch (_: Exception) {}
            }
            dismissSpiritualCard()
        }
        spiritualBox?.background = themedGlassBg(22, 246, withAlpha(borderColor, 200))
        isExpanded = false
        compactPill?.visibility = View.GONE
        expandedBox?.visibility = View.GONE
        spiritualBox?.visibility = View.VISIBLE
        applyCurrentAlpha()
        safeUpdateLayout()

        mainHandler.removeCallbacks(autoHideCardRunnable)
        mainHandler.postDelayed(autoHideCardRunnable, autoHideMs)
    }

    private fun openMainApp() {
        startActivity(Intent(this, MainActivity::class.java).apply {
            flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP
        })
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        when (intent?.action) {
            ACTION_STATE -> {
                intent.getStringExtra(EXTRA_STATION)?.takeIf { it.isNotBlank() }?.let { txtStation?.text = it }
                intent.getStringExtra(EXTRA_PRAYER)?.takeIf { it.isNotBlank() }?.let { txtPrayer?.text = it }
                isPlaying = intent.getBooleanExtra(EXTRA_PLAYING, false)
                txtSub?.text = if (isPlaying) "بث مباشر شغال الآن" else "متوقف مؤقتاً"
                btnPlayImg?.setImageResource(if (isPlaying) R.drawable.ic_island_pause else R.drawable.ic_island_play)
            }
            ACTION_THEME -> {
                themeBgHex = intent.getStringExtra(EXTRA_BG) ?: themeBgHex
                themeAccentHex = intent.getStringExtra(EXTRA_ACCENT) ?: themeAccentHex
                themeGoldHex = intent.getStringExtra(EXTRA_GOLD) ?: themeGoldHex
                themeTextHex = intent.getStringExtra(EXTRA_TEXT) ?: themeTextHex
                themeIsLight = intent.getBooleanExtra(EXTRA_IS_LIGHT, themeIsLight)
                prefs.edit()
                    .putString("theme_bg", themeBgHex)
                    .putString("theme_accent", themeAccentHex)
                    .putString("theme_gold", themeGoldHex)
                    .putString("theme_text", themeTextHex)
                    .putBoolean("theme_is_light", themeIsLight)
                    .apply()
                applyThemeColors()
            }
            ACTION_OPACITY -> {
                ghostOpacityPct = intent.getIntExtra(EXTRA_OPACITY_PCT, ghostOpacityPct).coerceIn(20, 100)
                prefs.edit().putInt("ghost_opacity", ghostOpacityPct).apply()
                opacityChip?.text = "شفافية $ghostOpacityPct%"
                applyCurrentAlpha()
            }
            ACTION_DOCK -> {
                cycleDockEdge()
            }
            ACTION_EVENT -> {
                val kind = intent.getStringExtra(EXTRA_EVENT_KIND) ?: "info"
                val title = intent.getStringExtra(EXTRA_EVENT_TITLE) ?: "يونس راديو"
                val body = intent.getStringExtra(EXTRA_EVENT_BODY) ?: ""
                val url = intent.getStringExtra(EXTRA_EVENT_URL) ?: ""
                val pkg = intent.getStringExtra(EXTRA_EVENT_PKG) ?: ""
                val isAppNotif = (kind == "app_notif")
                val borderC = when (kind) {
                    "update" -> parseColorSafe(themeAccentHex, Color.parseColor("#34D399"))
                    "friday", "prayer" -> parseColorSafe(themeGoldHex, Color.parseColor("#F59E0B"))
                    "app_notif" -> Color.parseColor("#38BDF8")
                    else -> parseColorSafe(themeGoldHex, Color.parseColor("#F59E0B"))
                }
                showCard(
                    tag = title,
                    ref = if (isAppNotif) "إشعار الجهاز" else "يونس راديو",
                    body = if (body.isNotBlank()) body else title,
                    borderColor = borderC,
                    url = url,
                    pkg = pkg,
                    autoHideMs = if (isAppNotif) 8500L else 11_000L,
                    isAppNotif = isAppNotif
                )
            }
        }
        return START_STICKY
    }

    override fun onDestroy() {
        isRunning = false
        mainHandler.removeCallbacksAndMessages(null)
        rootView?.let { try { wm.removeView(it) } catch (_: Exception) {} }
        super.onDestroy()
    }

    override fun onBind(intent: Intent?): IBinder? = null
}
