package com.younis.radio

import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Build
import androidx.core.content.FileProvider
import java.io.File
import java.io.FileOutputStream
import java.net.HttpURLConnection
import java.net.URL

object ApkUpdateInstaller {
    fun downloadAndInstall(
        ctx: Context,
        apkUrl: String,
        tag: String,
        onProgress: (Int, String) -> Unit
    ) {
        Thread {
            try {
                onProgress(5, "جاري الاتصال بخادم التحديث ($tag)...")
                val conn = (URL(apkUrl).openConnection() as HttpURLConnection).apply {
                    instanceFollowRedirects = true
                    connectTimeout = 15000
                    readTimeout = 30000
                }
                val total = conn.contentLengthLong
                val outFile = File(ctx.externalCacheDir ?: ctx.cacheDir, "Younis-Radio-$tag.apk")
                conn.inputStream.use { input ->
                    FileOutputStream(outFile).use { output ->
                        val buf = ByteArray(8192)
                        var downloaded = 0L
                        var lastPct = 5
                        while (true) {
                            val r = input.read(buf)
                            if (r <= 0) break
                            output.write(buf, 0, r)
                            downloaded += r
                            if (total > 0) {
                                val pct = ((downloaded * 100) / total).toInt().coerceIn(5, 99)
                                if (pct != lastPct) {
                                    lastPct = pct
                                    onProgress(pct, "جاري تنزيل التحديث $pct%...")
                                }
                            }
                        }
                    }
                }
                onProgress(100, "اكتمل التنزيل — جاري فتح التثبيت...")
                val uri: Uri = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
                    FileProvider.getUriForFile(ctx, "${ctx.packageName}.fileprovider", outFile)
                } else {
                    Uri.fromFile(outFile)
                }
                val intent = Intent(Intent.ACTION_VIEW).apply {
                    setDataAndType(uri, "application/vnd.android.package-archive")
                    addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_ACTIVITY_NEW_TASK)
                }
                ctx.startActivity(intent)
            } catch (e: Exception) {
                onProgress(-1, "تعذّر تنزيل التحديث: ${e.message ?: "خطأ شبكة"}")
            }
        }.start()
    }
}
