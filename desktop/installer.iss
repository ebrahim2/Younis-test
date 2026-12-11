[Setup]
AppId={{8D4F2E91-4B6A-47F2-9C1A-5E3C2D9F5001}
AppName=Younis Radio Desktop
AppVersion=11.5
AppPublisher=Younis Radio
DefaultDirName={localappdata}\Programs\YounisRadioDesktop
DefaultGroupName=Younis Radio
DisableProgramGroupPage=yes
PrivilegesRequired=lowest
OutputDir=installer-out
OutputBaseFilename=Younis-Radio-Setup-v11.5
SetupIconFile=app.ico
UninstallDisplayIcon={app}\YounisRadioDesktop.exe
Compression=lzma2/ultra64
SolidCompression=yes
WizardStyle=modern
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible

[Languages]
Name: "english"; MessagesFile: "compiler:Default.isl"

[Tasks]
Name: "desktopicon"; Description: "Create a Desktop shortcut (اختصار على سطح المكتب)"; GroupDescription: "Additional options:"
Name: "autostart"; Description: "Start Younis Radio with Windows (التشغيل التلقائي مع الويندوز)"; GroupDescription: "Additional options:"; Flags: unchecked

[Files]
Source: "publish\*"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs

[Icons]
Name: "{group}\Younis Radio"; Filename: "{app}\YounisRadioDesktop.exe"
Name: "{group}\Uninstall Younis Radio"; Filename: "{uninstallexe}"
Name: "{autodesktop}\Younis Radio"; Filename: "{app}\YounisRadioDesktop.exe"; Tasks: desktopicon

[Registry]
Root: HKCU; Subkey: "Software\Microsoft\Windows\CurrentVersion\Run"; ValueType: string; ValueName: "YounisRadioDesktop"; ValueData: """{app}\YounisRadioDesktop.exe"" --minimized"; Tasks: autostart; Flags: uninsdeletevalue

[Run]
Filename: "{app}\YounisRadioDesktop.exe"; Description: "Launch Younis Radio now (تشغيل يونس راديو الآن)"; Flags: nowait postinstall skipifsilent
