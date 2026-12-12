package com.younis.radio

import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.os.Build
import androidx.core.app.NotificationCompat
import org.json.JSONObject

object PrayerNotificationHelper {
    const val CH_PRAYER = "younis_prayer_live"
    const val CH_FRIDAY = "younis_friday_blessing"
    private const val ID_PRAYER = 4101
    private const val ID_FRIDAY = 4102

    fun ensureChannels(ctx: Context) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val nm = ctx.getSystemService(NotificationManager::class.java)
            nm.createNotificationChannel(
                NotificationChannel(CH_PRAYER, "مواقيت الصلاة الحية", NotificationManager.IMPORTANCE_LOW).apply {
                    setShowBadge(false)
                }
            )
            nm.createNotificationChannel(
                NotificationChannel(CH_FRIDAY, "تذكير يوم الجمعة وسورة الكهف", NotificationManager.IMPORTANCE_DEFAULT)
            )
        }
    }

    fun updatePrayerNotification(ctx: Context, jsonStr: String) {
        ensureChannels(ctx)
        try {
            val obj = JSONObject(jsonStr)
            val city = obj.optString("city", "")
            val prayerName = obj.optString("prayerName", "الصلاة القادمة")
            val prayerTime = obj.optString("prayerTime", "")
            val hijri = obj.optString("hijri", "")

            val openIntent = PendingIntent.getActivity(
                ctx, 0, Intent(ctx, MainActivity::class.java),
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            )
            val n = NotificationCompat.Builder(ctx, CH_PRAYER)
                .setSmallIcon(R.mipmap.ic_launcher)
                .setContentTitle("🕌 $prayerName • $prayerTime")
                .setContentText(listOf(city, hijri).filter { it.isNotBlank() }.joinToString(" • "))
                .setOngoing(true)
                .setSilent(true)
                .setContentIntent(openIntent)
                .build()
            ctx.getSystemService(NotificationManager::class.java).notify(ID_PRAYER, n)
        } catch (_: Exception) {}
    }

    fun postFridayNotification(ctx: Context, title: String, body: String) {
        ensureChannels(ctx)
        val openIntent = PendingIntent.getActivity(
            ctx, 1, Intent(ctx, MainActivity::class.java),
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        val n = NotificationCompat.Builder(ctx, CH_FRIDAY)
            .setSmallIcon(R.mipmap.ic_launcher)
            .setContentTitle(title.ifBlank { "🕌 جمعة مباركة — سورة الكهف" })
            .setContentText(body)
            .setStyle(NotificationCompat.BigTextStyle().bigText(body))
            .setAutoCancel(true)
            .setContentIntent(openIntent)
            .build()
        ctx.getSystemService(NotificationManager::class.java).notify(ID_FRIDAY, n)
    }
}
