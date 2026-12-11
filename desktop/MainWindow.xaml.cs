using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.IO;
using System.Net.Http;
using System.Runtime.InteropServices;
using System.Text.Json;
using System.Threading.Tasks;
using System.Windows;
using System.Windows.Interop;
using System.Windows.Threading;
using Microsoft.Web.WebView2.Core;
using Microsoft.Win32;

namespace YounisRadioDesktop
{
    public class FavoriteStationDto
    {
        public string Id { get; set; } = "";
        public string Name { get; set; } = "";
        public string Emoji { get; set; } = "📻";
    }

    public class RadioStateDto
    {
        public string Name { get; set; } = "يونس راديو";
        public string Status { get; set; } = "جاهز للتشغيل";
        public bool IsPlaying { get; set; }
        public bool Muted { get; set; }
        public int Volume { get; set; } = 80;
        public string Emoji { get; set; } = "🕌";
        public int Tasbih { get; set; }
        public int TasbihCount { get; set; }
        public int TasbihTarget { get; set; } = 33;
        public string TasbihPhrase { get; set; } = "سبحان الله";
        public string NextPrayerName { get; set; } = "";
        public string NextPrayerShort { get; set; } = "";
        public string NextPrayerFull { get; set; } = "";
        public string AmbientMode { get; set; } = "off";
        public string SleepRemaining { get; set; } = "";
        public bool IsRecording { get; set; }
        public string RecordDuration { get; set; } = "";
        public List<FavoriteStationDto> Favorites { get; set; } = new();
    }

    public partial class MainWindow : Window
    {
        [DllImport("dwmapi.dll")]
        private static extern int DwmSetWindowAttribute(IntPtr hwnd, int attr, ref int attrValue, int attrSize);

        [DllImport("user32.dll", SetLastError = true)]
        private static extern bool RegisterHotKey(IntPtr hWnd, int id, uint fsModifiers, uint vk);

        [DllImport("user32.dll", SetLastError = true)]
        private static extern bool UnregisterHotKey(IntPtr hWnd, int id);

        private const int WM_HOTKEY = 0x0312;
        private const uint MOD_ALT = 0x0001;
        private const uint MOD_CONTROL = 0x0002;
        private const uint MOD_NOREPEAT = 0x4000;

        private const int HK_TOGGLE = 9001;
        private const int HK_VOL_UP = 9002;
        private const int HK_VOL_DOWN = 9003;
        private const int HK_NEXT = 9004;
        private const int HK_PREV = 9005;
        private const int HK_SEARCH = 9006;

        private const uint VK_SPACE = 0x20;
        private const uint VK_LEFT = 0x25;
        private const uint VK_UP = 0x26;
        private const uint VK_RIGHT = 0x27;
        private const uint VK_DOWN = 0x28;
        private const uint VK_K = 0x4B;

        private IslandWindow? _island;
        private QuickSearchWindow? _quickSearch;
        private bool _forceClose;
        private bool _webReady;
        private IntPtr _hwnd = IntPtr.Zero;
        private HwndSource? _hwndSource;
        private readonly DispatcherTimer _callMonitorTimer;
        private bool _micWasActive;
        private bool _smartAutoPauseEnabled = true;

        public MainWindow()
        {
            InitializeComponent();
            SourceInitialized += (_, _) =>
            {
                try
                {
                    IntPtr hwnd = new WindowInteropHelper(this).Handle;
                    int dark = 1;
                    DwmSetWindowAttribute(hwnd, 20, ref dark, sizeof(int));
                    DwmSetWindowAttribute(hwnd, 19, ref dark, sizeof(int));
                }
                catch { }
            };
            Loaded += MainWindow_Loaded;
            SourceInitialized += MainWindow_SourceInitialized;
            Closing += MainWindow_Closing;

            SystemEvents.SessionSwitch += SystemEvents_SessionSwitch;

            _callMonitorTimer = new DispatcherTimer { Interval = TimeSpan.FromSeconds(2) };
            _callMonitorTimer.Tick += CallMonitorTimer_Tick;
            _callMonitorTimer.Start();
        }

        public void AttachIsland(IslandWindow island)
        {
            _island = island;
            _quickSearch = new QuickSearchWindow(this);
        }

        public void ToggleQuickSearch()
        {
            if (_quickSearch == null) _quickSearch = new QuickSearchWindow(this);
            if (_quickSearch.IsVisible) _quickSearch.Hide();
            else _quickSearch.OpenSpotlight();
        }

        public void SetSmartAutoPause(bool enabled)
        {
            _smartAutoPauseEnabled = enabled;
        }

        public void ForceClose()
        {
            _forceClose = true;
            _callMonitorTimer.Stop();
            SystemEvents.SessionSwitch -= SystemEvents_SessionSwitch;
            UnregisterAllHotkeys();
            _quickSearch?.Close();
            Close();
        }

        private void MainWindow_SourceInitialized(object? sender, EventArgs e)
        {
            _hwnd = new WindowInteropHelper(this).Handle;
            _hwndSource = HwndSource.FromHwnd(_hwnd);
            _hwndSource?.AddHook(WndProc);
            RegisterAllHotkeys();
        }

        private void RegisterAllHotkeys()
        {
            if (_hwnd == IntPtr.Zero) return;
            uint mods = MOD_CONTROL | MOD_ALT | MOD_NOREPEAT;
            RegisterHotKey(_hwnd, HK_TOGGLE, mods, VK_SPACE);
            RegisterHotKey(_hwnd, HK_VOL_UP, mods, VK_UP);
            RegisterHotKey(_hwnd, HK_VOL_DOWN, mods, VK_DOWN);
            RegisterHotKey(_hwnd, HK_NEXT, mods, VK_LEFT);
            RegisterHotKey(_hwnd, HK_PREV, mods, VK_RIGHT);
            RegisterHotKey(_hwnd, HK_SEARCH, mods, VK_K);
        }

        private void UnregisterAllHotkeys()
        {
            if (_hwnd == IntPtr.Zero) return;
            try
            {
                UnregisterHotKey(_hwnd, HK_TOGGLE);
                UnregisterHotKey(_hwnd, HK_VOL_UP);
                UnregisterHotKey(_hwnd, HK_VOL_DOWN);
                UnregisterHotKey(_hwnd, HK_NEXT);
                UnregisterHotKey(_hwnd, HK_PREV);
                UnregisterHotKey(_hwnd, HK_SEARCH);
                _hwndSource?.RemoveHook(WndProc);
            }
            catch { }
        }

        private IntPtr WndProc(IntPtr hwnd, int msg, IntPtr wParam, IntPtr lParam, ref bool handled)
        {
            if (msg == WM_HOTKEY)
            {
                int id = wParam.ToInt32();
                if (id == HK_TOGGLE) { SendHostCommand("toggle"); handled = true; }
                else if (id == HK_VOL_UP) { SendHostCommand("volUp"); handled = true; }
                else if (id == HK_VOL_DOWN) { SendHostCommand("volDown"); handled = true; }
                else if (id == HK_NEXT) { SendHostCommand("next"); handled = true; }
                else if (id == HK_PREV) { SendHostCommand("prev"); handled = true; }
                else if (id == HK_SEARCH) { ToggleQuickSearch(); handled = true; }
            }
            return IntPtr.Zero;
        }

        private void SystemEvents_SessionSwitch(object sender, SessionSwitchEventArgs e)
        {
            if (!_smartAutoPauseEnabled) return;
            if (e.Reason == SessionSwitchReason.SessionLock)
            {
                Dispatcher.Invoke(() => SendHostCommand("pauseForSystem", "🔒 توقف تلقائياً لقفل الشاشة"));
            }
            else if (e.Reason == SessionSwitchReason.SessionUnlock)
            {
                Dispatcher.Invoke(() => SendHostCommand("resumeFromSystem"));
            }
        }

        private void CallMonitorTimer_Tick(object? sender, EventArgs e)
        {
            if (!_smartAutoPauseEnabled) return;
            bool micInUse = IsMicrophoneInUseByCallApp();
            if (micInUse && !_micWasActive)
            {
                _micWasActive = true;
                SendHostCommand("pauseForSystem", "📞 توقف تلقائياً لوجود مكالمة نشطة");
            }
            else if (!micInUse && _micWasActive)
            {
                _micWasActive = false;
                SendHostCommand("resumeFromSystem");
            }
        }

        private static bool IsMicrophoneInUseByCallApp()
        {
            try
            {
                const string basePath = @"Software\Microsoft\Windows\CurrentVersion\CapabilityAccessManager\ConsentStore\microphone";
                if (CheckMicKeyActive(basePath)) return true;
                if (CheckMicKeyActive(basePath + @"\NonPackaged")) return true;
            }
            catch { }
            return false;
        }

        private static bool CheckMicKeyActive(string subKeyPath)
        {
            using var root = Registry.CurrentUser.OpenSubKey(subKeyPath, false);
            if (root == null) return false;
            foreach (string name in root.GetSubKeyNames())
            {
                if (name.Equals("NonPackaged", StringComparison.OrdinalIgnoreCase)) continue;
                if (name.Contains("YounisRadio", StringComparison.OrdinalIgnoreCase)) continue;
                using var appKey = root.OpenSubKey(name, false);
                if (appKey == null) continue;
                object? startObj = appKey.GetValue("LastUsedTimeStart");
                object? stopObj = appKey.GetValue("LastUsedTimeStop");
                if (startObj is long startVal && startVal > 0 && stopObj is long stopVal && stopVal == 0)
                {
                    return true;
                }
            }
            return false;
        }

        private void MainWindow_Closing(object? sender, CancelEventArgs e)
        {
            if (!_forceClose)
            {
                e.Cancel = true;
                Hide();
            }
        }

        private async void MainWindow_Loaded(object sender, RoutedEventArgs e)
        {
            try
            {
                string userDataDir = Path.Combine(
                    Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                    "YounisRadioDesktop",
                    "WebView2Data"
                );
                Directory.CreateDirectory(userDataDir);

                var env = await CoreWebView2Environment.CreateAsync(null, userDataDir);
                await RadioWebView.EnsureCoreWebView2Async(env);

                var core = RadioWebView.CoreWebView2;
                core.Settings.IsStatusBarEnabled = false;
                core.Settings.AreDefaultContextMenusEnabled = true;

                core.PermissionRequested += (_, args) =>
                {
                    if (args.PermissionKind == CoreWebView2PermissionKind.Geolocation ||
                        args.PermissionKind == CoreWebView2PermissionKind.Notifications)
                    {
                        args.State = CoreWebView2PermissionState.Allow;
                    }
                };

                core.WebMessageReceived += Core_WebMessageReceived;

                // v12.0 True Fullscreen Support for Mushaf (hides Windows title bar & taskbar cleanly!)
                WindowState _preFsState = WindowState.Normal;
                core.ContainsFullScreenElementChanged += (_, __) =>
                {
                    Dispatcher.Invoke(() =>
                    {
                        if (core.ContainsFullScreenElement)
                        {
                            _preFsState = this.WindowState;
                            this.WindowStyle = WindowStyle.None;
                            this.ResizeMode = ResizeMode.NoResize;
                            this.WindowState = WindowState.Normal;
                            this.WindowState = WindowState.Maximized;
                        }
                        else
                        {
                            this.ResizeMode = ResizeMode.CanResize;
                            this.WindowStyle = WindowStyle.SingleBorderWindow;
                            this.WindowState = _preFsState == WindowState.Maximized ? WindowState.Maximized : WindowState.Normal;
                        }
                    });
                };

                string wwwrootPath = Path.Combine(AppContext.BaseDirectory, "wwwroot");
                if (Directory.Exists(wwwrootPath))
                {
                    core.SetVirtualHostNameToFolderMapping(
                        "app.younisradio.local",
                        wwwrootPath,
                        CoreWebView2HostResourceAccessKind.Allow
                    );
                    core.Navigate("https://app.younisradio.local/index.html");
                }
                else
                {
                    core.Navigate("https://ebrahim2.github.io/Younis-Radio-Web/");
                }

                _webReady = true;
                _ = CheckForGitHubUpdateAsync();
            }
            catch (Exception ex)
            {
                MessageBox.Show(
                    "تأكد من وجود Microsoft Edge WebView2 Runtime على جهازك.\n" + ex.Message,
                    "يونس راديو",
                    MessageBoxButton.OK,
                    MessageBoxImage.Warning
                );
            }
        }

        private async Task CheckForGitHubUpdateAsync()
        {
            try
            {
                await Task.Delay(5000);
                using var http = new HttpClient { Timeout = TimeSpan.FromSeconds(8) };
                http.DefaultRequestHeaders.UserAgent.ParseAdd("YounisRadioDesktop/12.0");
                var resp = await http.GetAsync("https://api.github.com/repos/ebrahim2/Younis-test/releases/latest");
                if (!resp.IsSuccessStatusCode) return;

                string json = await resp.Content.ReadAsStringAsync();
                using var doc = JsonDocument.Parse(json);
                var root = doc.RootElement;
                string tag = root.TryGetProperty("tag_name", out var t) ? (t.GetString() ?? "") : "";
                string htmlUrl = root.TryGetProperty("html_url", out var u) ? (u.GetString() ?? "") : "";
                string directExeUrl = "";
                if (root.TryGetProperty("assets", out var assets) && assets.ValueKind == JsonValueKind.Array)
                {
                    foreach (var asset in assets.EnumerateArray())
                    {
                        string aname = asset.TryGetProperty("name", out var an) ? (an.GetString() ?? "") : "";
                        string dl = asset.TryGetProperty("browser_download_url", out var ad) ? (ad.GetString() ?? "") : "";
                        if (aname.EndsWith(".exe", StringComparison.OrdinalIgnoreCase) && !string.IsNullOrWhiteSpace(dl))
                        {
                            directExeUrl = dl;
                            break;
                        }
                    }
                }

                double.TryParse(tag.Trim().TrimStart('v', 'V'), System.Globalization.NumberStyles.Any, System.Globalization.CultureInfo.InvariantCulture, out double latestVer);
                double.TryParse(App.AppVersionTag.Trim().TrimStart('v', 'V'), System.Globalization.NumberStyles.Any, System.Globalization.CultureInfo.InvariantCulture, out double curVer);
                if (!string.IsNullOrWhiteSpace(tag) &&
                    latestVer > curVer &&
                    !string.IsNullOrWhiteSpace(htmlUrl))
                {
                    Dispatcher.Invoke(() => _island?.NotifyUpdateAvailable(tag.Trim(), htmlUrl, directExeUrl));
                }
            }
            catch { }
        }

        private void Core_WebMessageReceived(object? sender, CoreWebView2WebMessageReceivedEventArgs e)
        {
            try
            {
                using var doc = JsonDocument.Parse(e.WebMessageAsJson);
                var root = doc.RootElement;
                if (!root.TryGetProperty("type", out var tProp)) return;
                string msgType = tProp.GetString() ?? "";

                if (msgType == "state" && root.TryGetProperty("payload", out var p))
                {
                    var dto = new RadioStateDto
                    {
                        Name = p.TryGetProperty("name", out var n) ? (n.GetString() ?? "يونس راديو") : "يونس راديو",
                        Status = p.TryGetProperty("status", out var s) ? (s.GetString() ?? "") : "",
                        IsPlaying = p.TryGetProperty("isPlaying", out var ip) && ip.GetBoolean(),
                        Muted = p.TryGetProperty("muted", out var m) && m.GetBoolean(),
                        Volume = p.TryGetProperty("volume", out var v) ? v.GetInt32() : 80,
                        Emoji = p.TryGetProperty("emoji", out var em) ? (em.GetString() ?? "🕌") : "🕌",
                        Tasbih = p.TryGetProperty("tasbih", out var tb) ? tb.GetInt32() : 0,
                        TasbihCount = p.TryGetProperty("tasbihCount", out var tc) ? tc.GetInt32() : 0,
                        TasbihTarget = p.TryGetProperty("tasbihTarget", out var tt) ? tt.GetInt32() : 33,
                        TasbihPhrase = p.TryGetProperty("tasbihPhrase", out var tp) ? (tp.GetString() ?? "سبحان الله") : "سبحان الله",
                        NextPrayerName = p.TryGetProperty("nextPrayerName", out var pn) ? (pn.GetString() ?? "") : "",
                        NextPrayerShort = p.TryGetProperty("nextPrayerShort", out var ps) ? (ps.GetString() ?? "") : "",
                        NextPrayerFull = p.TryGetProperty("nextPrayerFull", out var pf) ? (pf.GetString() ?? "") : "",
                        AmbientMode = p.TryGetProperty("ambientMode", out var am) ? (am.GetString() ?? "off") : "off",
                        SleepRemaining = p.TryGetProperty("sleepRemaining", out var sr) ? (sr.GetString() ?? "") : "",
                        IsRecording = p.TryGetProperty("isRecording", out var ir) && ir.GetBoolean(),
                        RecordDuration = p.TryGetProperty("recordDuration", out var rd) ? (rd.GetString() ?? "") : ""
                    };

                    if (p.TryGetProperty("favoritesList", out var fl) && fl.ValueKind == JsonValueKind.Array)
                    {
                        foreach (var item in fl.EnumerateArray())
                        {
                            dto.Favorites.Add(new FavoriteStationDto
                            {
                                Id = item.TryGetProperty("id", out var fi) ? (fi.GetString() ?? "") : "",
                                Name = item.TryGetProperty("name", out var fn) ? (fn.GetString() ?? "") : "",
                                Emoji = item.TryGetProperty("emoji", out var fe) ? (fe.GetString() ?? "📻") : "📻"
                            });
                        }
                    }

                    Dispatcher.Invoke(() => _island?.ApplyLiveState(dto));
                }
                else if (msgType == "prayerAlert" && root.TryGetProperty("payload", out var pa))
                {
                    string kind = pa.TryGetProperty("kind", out var k) ? (k.GetString() ?? "adhan") : "adhan";
                    string pName = pa.TryGetProperty("prayerName", out var pn) ? (pn.GetString() ?? "") : "";
                    string msg = pa.TryGetProperty("message", out var pm) ? (pm.GetString() ?? "") : "";
                    Dispatcher.Invoke(() => _island?.ShowPrayerAlertCard(kind, pName, msg));
                }
                else if (msgType == "themeUpdate" && root.TryGetProperty("payload", out var th))
                {
                    string bg = th.TryGetProperty("bg", out var v1) ? (v1.GetString() ?? "#051A18") : "#051A18";
                    string card = th.TryGetProperty("card", out var v2) ? (v2.GetString() ?? "#092926") : "#092926";
                    string acc = th.TryGetProperty("accent", out var v3) ? (v3.GetString() ?? "#10B981") : "#10B981";
                    string gld = th.TryGetProperty("gold", out var v4) ? (v4.GetString() ?? "#F59E0B") : "#F59E0B";
                    string txt = th.TryGetProperty("text", out var v5) ? (v5.GetString() ?? "#FFFFFF") : "#FFFFFF";
                    string mut = th.TryGetProperty("muted", out var v6) ? (v6.GetString() ?? "#94A3B8") : "#94A3B8";
                    bool isL = th.TryGetProperty("isLight", out var v7) && v7.GetBoolean();
                    Dispatcher.Invoke(() => _island?.ApplyThemePalette(bg, card, acc, gld, txt, mut, isL));
                }
                else if (msgType == "catalog" && root.TryGetProperty("payload", out var catPayload))
                {
                    var items = new List<CatalogStationDto>();
                    if (catPayload.TryGetProperty("stations", out var stArr) && stArr.ValueKind == JsonValueKind.Array)
                    {
                        foreach (var item in stArr.EnumerateArray())
                        {
                            items.Add(new CatalogStationDto
                            {
                                Id = item.TryGetProperty("id", out var iId) ? (iId.GetString() ?? "") : "",
                                Name = item.TryGetProperty("name", out var iNm) ? (iNm.GetString() ?? "") : "",
                                Norm = item.TryGetProperty("norm", out var iNo) ? (iNo.GetString() ?? "") : "",
                                Group = item.TryGetProperty("group", out var iGr) ? (iGr.GetString() ?? "") : "",
                                Emoji = item.TryGetProperty("emoji", out var iEm) ? (iEm.GetString() ?? "📻") : "📻",
                                HasSurahs = item.TryGetProperty("hasSurahs", out var iHs) && iHs.GetBoolean()
                            });
                        }
                    }
                    Dispatcher.Invoke(() => _quickSearch?.SetCatalog(items));
                }
            }
            catch { }
        }

        public void SendHostCommand(string cmd, object? value = null)
        {
            if (!_webReady || RadioWebView.CoreWebView2 == null) return;
            try
            {
                string json = value == null
                    ? JsonSerializer.Serialize(new { cmd })
                    : JsonSerializer.Serialize(new { cmd, value });
                RadioWebView.CoreWebView2.PostWebMessageAsJson(json);
            }
            catch { }
        }
    }
}
