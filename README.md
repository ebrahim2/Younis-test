# 📻 يونس راديو — المشروع الموحّد (`Younis Radio Monorepo v11.3`)

مستودع موحّد يجمع الإصدارات الثلاثة (**الويب + الأندرويد + الويندوز**) في مشروع واحد مع مزامنة تلقائية لواجهة المستخدم وبناء وإصدار موحّد عبر GitHub Actions.

## هيكل المشروع
- `web/` — المصدر الوحيد للواجهة (HTML / CSS / JS / Icons). أي تعديل هنا يُنسخ تلقائياً لنسختي الأندرويد والويندوز أثناء البناء.
- `android/` — تطبيق الأندرويد (Kotlin + ExoPlayer + الجزيرة العائمة + مفتاح التوقيع الثابت `app/younis-radio.jks`).
- `desktop/` — تطبيق الويندوز (WPF .NET 8 + WebView2 + الجزيرة الزجاجية + مثبّت Inno Setup).
- `.github/workflows/build-all.yml` — سير عمل موحّد يبني الأندرويد والويندوز وينشر الويب ويصدر Release واحد.

## خطوات التفعيل لمرة واحدة على المستودع الجديد
1. **صلاحيات البناء والإصدار:** من `Settings → Actions → General → Workflow permissions` اختر **Read and write permissions** ثم اضغط **Save**.
2. **نشر نسخة الويب (اختياري):** من `Settings → Pages` اجعل **Source** هو **GitHub Actions** (يتطلب أن يكون المستودع Public في الخطة المجانية).
3. **التشغيل اليدوي الانتقائي:** من تبويب **Actions → Build & Release Younis Radio → Run workflow** يمكنك بناء الكل أو منصة واحدة فقط (`android` / `windows` / `web`) وتحديد هل تريد نشر Release أم الاكتفاء بملفات الاختبار (Artifacts).
