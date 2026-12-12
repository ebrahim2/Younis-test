# يونس راديو — نسخة الأندرويد الموقّعة (Younis Radio Android v14.0 Signed)

مشروع أندرويد أصلي (`Kotlin + Media3 ExoPlayer + WebViewAssetLoader + Dynamic Island + GPS + Bluetooth Car Auto-Launch`) مدمج به كامل واجهة **يونس راديو v14.0** ومُجهّز بمفتاح توقيع Release (`app/younis-release.jks`).

## المواصفات
* **Package ID:** `com.younis.radio`
* **Version:** `14.0` (`versionCode = 1400`)
* **جسر أندرويد كامل (`AndroidBridge`):** تنفيذ كامل لجميع الـ 30 دالة (تشغيل خلفي بـ Media3 ExoPlayer، الجزيرة العائمة فوق التطبيقات، مواقيت الصلاة وتنبيه يوم الجمعة، البوصلة، عدّاد سرعة GPS الأصلي، بلوتوث السيارة، مشاركة الصور والنصوص، والتحديث التلقائي داخل التطبيق).

## خطوات بناء ملف APK الموقّع
1. افتح المجلد في **Android Studio** واضغط `Build > Build APK(s)` (أو نفّذ `gradle assembleRelease`).
2. أو ارفع المشروع على **GitHub** وسيقوم ملف `.github/workflows/build-android.yml` ببناء ملف `app-release.apk` الموقّع تلقائياً.
