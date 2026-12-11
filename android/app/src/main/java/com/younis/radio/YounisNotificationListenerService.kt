package com.younis.radio

import android.app.Notification
import android.content.Intent
import android.service.notification.NotificationListenerService
import android.service.notification.StatusBarNotification

class YounisNotificationListenerService : NotificationListenerService() {

    private var lastKey: String = ""
    private var lastPostMs: Long = 0L

    override fun onNotificationPosted(sbn: StatusBarNotification?) {
        if (sbn == null) return
        if (!FloatingIslandService.isRunning) return

        val pkg = sbn.packageName ?: return
        // Ignore our own notifications & ongoing system/media notifications
        if (pkg == packageName || pkg == "android" || pkg == "com.android.systemui") return
        if (sbn.isOngoing) return

        val notif = sbn.notification ?: return
        val extras = notif.extras ?: return
        val title = extras.getCharSequence(Notification.EXTRA_TITLE)?.toString()?.trim() ?: ""
        val text = (extras.getCharSequence(Notification.EXTRA_BIG_TEXT)
            ?: extras.getCharSequence(Notification.EXTRA_TEXT))?.toString()?.trim() ?: ""

        if (title.isEmpty() && text.isEmpty()) return

        // Deduplicate rapid double-posts from messaging apps
        val sig = "$pkg|$title|$text"
        val now = System.currentTimeMillis()
        if (sig == lastKey && (now - lastPostMs) < 3500L) return
        lastKey = sig
        lastPostMs = now

        val appLabel = try {
            val pm = packageManager
            val ai = pm.getApplicationInfo(pkg, 0)
            pm.getApplicationLabel(ai).toString()
        } catch (_: Exception) {
            "إشعار"
        }

        val displayBody = when {
            title.isNotEmpty() && text.isNotEmpty() -> "$title: $text"
            text.isNotEmpty() -> text
            else -> title
        }

        val svc = Intent(this, FloatingIslandService::class.java).apply {
            action = FloatingIslandService.ACTION_EVENT
            putExtra(FloatingIslandService.EXTRA_EVENT_KIND, "app_notif")
            putExtra(FloatingIslandService.EXTRA_EVENT_TITLE, "🔔 $appLabel")
            putExtra(FloatingIslandService.EXTRA_EVENT_BODY, displayBody.take(180))
            putExtra(FloatingIslandService.EXTRA_EVENT_PKG, pkg)
        }
        try { startService(svc) } catch (_: Exception) {}
    }
}
