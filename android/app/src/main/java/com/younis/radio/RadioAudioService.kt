package com.younis.radio

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.Context
import android.content.Intent
import android.os.Build
import android.os.Handler
import android.os.IBinder
import android.os.Looper
import androidx.core.app.NotificationCompat
import androidx.media3.common.AudioAttributes
import androidx.media3.common.C
import androidx.media3.common.MediaItem
import androidx.media3.common.PlaybackException
import androidx.media3.common.Player
import androidx.media3.exoplayer.ExoPlayer

class RadioAudioService : Service() {
    companion object {
        const val CH_PLAYBACK = "younis_radio_playback"
        const val NOTIF_ID = 3001
        const val ACT_PLAY = "com.younis.radio.ACT_PLAY"
        const val ACT_PAUSE = "com.younis.radio.ACT_PAUSE"
        const val ACT_RESUME = "com.younis.radio.ACT_RESUME"
        const val ACT_VOLUME = "com.younis.radio.ACT_VOLUME"
        const val ACT_STOP = "com.younis.radio.ACT_STOP"

        @Volatile var isPlayingNow: Boolean = false
        @Volatile var currentTitle: String = "يونس راديو"
        @Volatile var currentSub: String = "بث مباشر"
        @Volatile var currentUrl: String = ""
        @Volatile var onStateCallback: ((Boolean, Boolean, Long, Long) -> Unit)? = null
        @Volatile var onErrorCallback: ((String) -> Unit)? = null
    }

    private var player: ExoPlayer? = null
    private val mainHandler = Handler(Looper.getMainLooper())
    private val progressTicker = object : Runnable {
        override fun run() {
            player?.let { p ->
                val playing = p.isPlaying
                val buf = p.playbackState == Player.STATE_BUFFERING
                isPlayingNow = playing
                onStateCallback?.invoke(playing, buf, p.currentPosition.coerceAtLeast(0L), p.duration.coerceAtLeast(0L))
            }
            mainHandler.postDelayed(this, 1000L)
        }
    }

    override fun onCreate() {
        super.onCreate()
        createChannel()
        val attrs = AudioAttributes.Builder()
            .setUsage(C.USAGE_MEDIA)
            .setContentType(C.AUDIO_CONTENT_TYPE_SPEECH)
            .build()
        player = ExoPlayer.Builder(this).build().apply {
            setAudioAttributes(attrs, true)
            setHandleAudioBecomingNoisy(true)
            addListener(object : Player.Listener {
                override fun onIsPlayingChanged(isPlaying: Boolean) {
                    isPlayingNow = isPlaying
                    updateNotification()
                    onStateCallback?.invoke(isPlaying, playbackState == Player.STATE_BUFFERING, currentPosition.coerceAtLeast(0L), duration.coerceAtLeast(0L))
                }
                override fun onPlaybackStateChanged(state: Int) {
                    val buf = state == Player.STATE_BUFFERING
                    onStateCallback?.invoke(isPlaying, buf, currentPosition.coerceAtLeast(0L), duration.coerceAtLeast(0L))
                }
                override fun onPlayerError(error: PlaybackException) {
                    isPlayingNow = false
                    onErrorCallback?.invoke(currentUrl)
                }
            })
        }
        mainHandler.post(progressTicker)
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        startForeground(NOTIF_ID, buildNotification())
        when (intent?.action) {
            ACT_PLAY -> {
                val url = intent.getStringExtra("url") ?: return START_STICKY
                currentUrl = url
                currentTitle = intent.getStringExtra("title") ?: "يونس راديو"
                currentSub = intent.getStringExtra("sub") ?: "بث مباشر"
                val resumeMs = intent.getLongExtra("resumeMs", 0L)
                val vol = intent.getFloatExtra("volume", 0.9f).coerceIn(0f, 1f)
                player?.let { p ->
                    p.stop()
                    p.volume = vol
                    p.setMediaItem(MediaItem.fromUri(url))
                    p.prepare()
                    if (resumeMs > 2000L) p.seekTo(resumeMs)
                    p.playWhenReady = true
                }
                updateNotification()
            }
            ACT_PAUSE -> {
                player?.pause()
                updateNotification()
            }
            ACT_RESUME -> {
                player?.play()
                updateNotification()
            }
            ACT_VOLUME -> {
                val vol = intent.getFloatExtra("volume", 0.9f).coerceIn(0f, 1f)
                player?.volume = vol
            }
            ACT_STOP -> {
                player?.stop()
                stopForeground(STOP_FOREGROUND_REMOVE)
                stopSelf()
            }
        }
        return START_STICKY
    }

    private fun createChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val nm = getSystemService(NotificationManager::class.java)
            nm.createNotificationChannel(
                NotificationChannel(CH_PLAYBACK, "مشغّل يونس راديو", NotificationManager.IMPORTANCE_LOW).apply {
                    setShowBadge(false)
                }
            )
        }
    }

    private fun buildNotification(): Notification {
        val openIntent = PendingIntent.getActivity(
            this, 0, Intent(this, MainActivity::class.java),
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        val toggleAct = if (isPlayingNow) ACT_PAUSE else ACT_RESUME
        val togglePi = PendingIntent.getService(
            this, 2, Intent(this, RadioAudioService::class.java).setAction(toggleAct),
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        return NotificationCompat.Builder(this, CH_PLAYBACK)
            .setSmallIcon(R.mipmap.ic_launcher)
            .setContentTitle(currentTitle)
            .setContentText(currentSub)
            .setOngoing(isPlayingNow)
            .setSilent(true)
            .setContentIntent(openIntent)
            .addAction(0, if (isPlayingNow) "إيقاف مؤقت" else "تشغيل", togglePi)
            .build()
    }

    private fun updateNotification() {
        val nm = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        nm.notify(NOTIF_ID, buildNotification())
    }

    override fun onDestroy() {
        mainHandler.removeCallbacks(progressTicker)
        player?.release()
        player = null
        super.onDestroy()
    }

    override fun onBind(intent: Intent?): IBinder? = null
}
