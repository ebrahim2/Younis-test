@echo off
chcp 65001 >nul
echo جاري بناء يونس راديو v7.0 لسطح المكتب...
dotnet publish YounisRadioDesktop.csproj -c Release -r win-x64 --self-contained true -p:PublishSingleFile=true -p:IncludeNativeLibrariesForSelfExtract=true -o ./publish
if exist "C:\Program Files (x86)\Inno Setup 6\ISCC.exe" (
  "C:\Program Files (x86)\Inno Setup 6\ISCC.exe" installer.iss
  echo تم إنشاء ملف التسطيب: installer-out\Younis-Radio-Setup-v7.0.exe
)
pause
