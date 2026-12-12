# يونس راديو — نسخة سطح المكتب لويندوز (Younis Radio Desktop v14.0)

تطبيق ويندوز أصلي مبني بـ **.NET 8 WPF + WebView2** مع جزيرة عائمة (`Edge Dynamic Island`) متزامنة مع الـ 28 ثيماً وأيقونة شريط المهام (`System Tray`) وإشعارات الصلاة، ومُدمج به كامل واجهة **يونس راديو v14.0** في `wwwroot/`.

## خطوات البناء على ويندوز
```powershell
dotnet publish YounisRadioDesktop.csproj -c Release -r win-x64 --self-contained true -o publish
```
لبناء ملف التثبيت `Younis-Radio-Setup-v14.0.exe` شغّل `iscc installer.iss` (باستخدام Inno Setup 6) أو ارفع المشروع على GitHub ليعمل البناء التلقائي عبر `.github/workflows/build-desktop.yml`.
