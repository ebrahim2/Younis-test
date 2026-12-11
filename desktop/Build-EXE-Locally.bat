@echo off
chcp 65001 >nul
echo جاري مزامنة واجهة الويب وبناء يونس راديو v11.2 لسطح المكتب...
if exist "..\web\index.html" (
  robocopy "..\web" "wwwroot" /MIR /NFL /NDL /NJH /NJS /NC /NS >nul
)
dotnet publish YounisRadioDesktop.csproj -c Release -r win-x64 --self-contained true -p:PublishSingleFile=true -p:IncludeNativeLibrariesForSelfExtract=true -o ./publish
if exist "C:\Program Files (x86)\Inno Setup 6\ISCC.exe" (
  "C:\Program Files (x86)\Inno Setup 6\ISCC.exe" installer.iss
  echo تم إنشاء ملف التسطيب: installer-out\Younis-Radio-Setup-v11.2.exe
)
pause
