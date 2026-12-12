package com.younis.radio

import android.app.Service
import android.content.Intent
import android.graphics.Color
import android.graphics.PixelFormat
import android.graphics.drawable.GradientDrawable
import android.os.Build
import android.os.IBinder
import android.provider.Settings
import android.view.Gravity
import android.view.MotionEvent
import android.view.WindowManager
import android.widget.LinearLayout
import android.widget.TextView

class DynamicIslandService : Service() {
    companion object {
        @Volatile var isRunning: Boolean = false
        @Volatile var bgColor: Int = Color.parseColor("#0A2623")
        @Volatile var accentColor: Int = Color.parseColor("#27D99B")
        @Volatile var textColor: Int = Color.WHITE
        @Volatile var islandAlpha: Float = 0.94f
        @Volatile var dockTop: Boolean = true
        @Volatile var activeInstance: DynamicIslandService? = null
    }

    private var wm: WindowManager? = null
    private var rootView: LinearLayout? = null
    private var titleView: TextView? = null
    private var subView: TextView? = null
    private var lp: WindowManager.LayoutParams? = null

    override fun onCreate() {
        super.onCreate()
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M && !Settings.canDrawOverlays(this)) {
            stopSelf()
            return
        }
        wm = getSystemService(WINDOW_SERVICE) as WindowManager
        val density = resources.displayMetrics.density
        val padH = (16 * density).toInt()
        val padV = (10 * density).toInt()

        rootView = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(padH, padV, padH, padV)
            alpha = islandAlpha
        }
        titleView = TextView(this).apply {
            text = RadioAudioService.currentTitle
            textSize = 13f
            setTextColor(textColor)
        }
        subView = TextView(this).apply {
            text = RadioAudioService.currentSub
            textSize = 11f
            setTextColor(accentColor)
        }
        rootView?.addView(titleView)
        rootView?.addView(subView)
        applyStyle()

        val type = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O)
            WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY
        else
            @Suppress("DEPRECATION") WindowManager.LayoutParams.TYPE_PHONE

        lp = WindowManager.LayoutParams(
            WindowManager.LayoutParams.WRAP_CONTENT,
            WindowManager.LayoutParams.WRAP_CONTENT,
            type,
            WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE,
            PixelFormat.TRANSLUCENT
        ).apply {
            gravity = Gravity.TOP or Gravity.CENTER_HORIZONTAL
            y = (36 * density).toInt()
        }

        var initY = 0
        var touchY = 0f
        rootView?.setOnTouchListener { _, ev ->
            when (ev.action) {
                MotionEvent.ACTION_DOWN -> {
                    initY = lp?.y ?: 0
                    touchY = ev.rawY
                    true
                }
                MotionEvent.ACTION_MOVE -> {
                    lp?.y = initY + (ev.rawY - touchY).toInt()
                    try { wm?.updateViewLayout(rootView, lp) } catch (_: Exception) {}
                    true
                }
                MotionEvent.ACTION_UP -> {
                    if (kotlin.math.abs(ev.rawY - touchY) < 12) {
                        val open = Intent(this, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                        startActivity(open)
                    }
                    true
                }
                else -> false
            }
        }

        try {
            wm?.addView(rootView, lp)
            isRunning = true
            activeInstance = this
        } catch (_: Exception) {
            stopSelf()
        }
    }

    fun applyStyle() {
        val density = resources.displayMetrics.density
        val gd = GradientDrawable().apply {
            setColor(bgColor)
            cornerRadius = 26 * density
            setStroke((1.5f * density).toInt(), accentColor)
        }
        rootView?.background = gd
        rootView?.alpha = islandAlpha
        titleView?.setTextColor(textColor)
        subView?.setTextColor(accentColor)
    }

    fun updateText(title: String, sub: String) {
        rootView?.post {
            titleView?.text = title
            subView?.text = sub
        }
    }

    fun cycleDock() {
        dockTop = !dockTop
        rootView?.post {
            lp?.gravity = (if (dockTop) Gravity.TOP else Gravity.BOTTOM) or Gravity.CENTER_HORIZONTAL
            try { wm?.updateViewLayout(rootView, lp) } catch (_: Exception) {}
        }
    }

    override fun onDestroy() {
        isRunning = false
        activeInstance = null
        try { if (rootView != null) wm?.removeView(rootView) } catch (_: Exception) {}
        super.onDestroy()
    }

    override fun onBind(intent: Intent?): IBinder? = null
}
