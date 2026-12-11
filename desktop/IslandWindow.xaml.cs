using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Net.Http;
using System.Runtime.InteropServices;
using System.Windows.Interop;
using System.Text.Json;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Input;
using System.Windows.Media;
using System.Windows.Threading;

namespace YounisRadioDesktop
{
    public class ReminderItem
    {
        public string type { get; set; } = "quran";
        public string icon { get; set; } = "📖";
        public string tag { get; set; } = "آية قرآنية";
        public string @ref { get; set; } = "";
        public string text { get; set; } = "";
    }

    public class IslandConfig
    {
        public string Dock { get; set; } = "left";
        public double GhostOpacity { get; set; } = 0.26;
        public int IntervalMin { get; set; } = 5;
        public double TopRatio { get; set; } = 0.45;
        public bool SmartAutoPause { get; set; } = true;
        public int ReadToday { get; set; } = 0;
        public string ReadDay { get; set; } = DateTime.Now.ToString("yyyy-MM-dd");
    }

    public partial class IslandWindow : Window
    {
        private readonly MainWindow _main;
        private readonly List<ReminderItem> _reminders = new();
        private readonly Random _rand = new();
        private readonly int[] _intervals = { 1, 3, 5, 10, 15, 30 };
        private readonly string[] _tasbihPhrases = {
            "سبحان الله",
            "الحمد لله",
            "الله أكبر",
            "لا إله إلا الله",
            "أستغفر الله العظيم",
            "اللهم صلّ على محمد"
        };
        private readonly string _cfgPath;
        private IslandConfig _cfg = new();

        private string _mode = "compact";
        private string _activeDrawer = "none";
        private bool _forceClose;
        private bool _isPlaying;
        private bool _isMuted;
        private int _volume = 80;
        private bool _syncingVolFromWeb;
        private bool _syncingChecks;

        private int _tasbihToday;
        private int _tasbihCount;
        private int _tasbihTarget = 33;
        private string _tasbihPhrase = "سبحان الله";
        private string _ambientMode = "off";
        private string _sleepRemaining = "";
        private bool _isRecording;
        private string _recordDuration = "";
        private List<FavoriteStationDto> _favorites = new();
        private string _lastFavsSignature = "";

        private bool _hasUpdateBanner;
        private string _updateUrl = "";
        [DllImport("user32.dll", SetLastError = true)]
        private static extern bool SetWindowPos(IntPtr hWnd, IntPtr hWndInsertAfter, int X, int Y, int cx, int cy, uint uFlags);

        private static readonly IntPtr HWND_TOPMOST = new IntPtr(-1);
        private const uint SWP_NOMOVE = 0x0002;
        private const uint SWP_NOSIZE = 0x0001;
        private const uint SWP_NOACTIVATE = 0x0010;

        private string _updateDirectExeUrl = "";
        private bool _downloadingUpdate;
        private readonly DispatcherTimer _topMostTimer;

        private void EnforceAlwaysOnTopOverFolders()
        {
            try
            {
                Topmost = true;
                var hwnd = new WindowInteropHelper(this).Handle;
                if (hwnd != IntPtr.Zero)
                {
                    SetWindowPos(hwnd, HWND_TOPMOST, 0, 0, 0, 0, SWP_NOMOVE | SWP_NOSIZE | SWP_NOACTIVATE);
                }
            }
            catch { }
        }


        private int _lastSpIndex = -1;
        private ReminderItem? _currentSp;

        private double _targetLeft = -24;
        private double _targetOpacity = 0.26;
        private double _targetTop = 120;
        private DateTime _suppressHoverUntil = DateTime.MinValue;

        private readonly DispatcherTimer _animTimer;
        private readonly DispatcherTimer _eqTimer;
        private readonly DispatcherTimer _tuckTimer;
        private readonly DispatcherTimer _spHideTimer;
        private readonly DispatcherTimer _spScheduleTimer;

        public IslandWindow(MainWindow main)
        {
            InitializeComponent();
            _main = main;

            string dataDir = Path.Combine(
                Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                "YounisRadioDesktop"
            );
            Directory.CreateDirectory(dataDir);
            _cfgPath = Path.Combine(dataDir, "island-config.json");

            LoadConfigAndReminders();
            UpdateVolumeUI();
            UpdateTasbihUI();
            UpdateFocusButtonsUI();

            _animTimer = new DispatcherTimer { Interval = TimeSpan.FromMilliseconds(16) };
            _animTimer.Tick += (_, _) =>
            {
                double dx = _targetLeft - Left;
                Left = Math.Abs(dx) > 0.7 ? Left + dx * 0.22 : _targetLeft;
                double dy = _targetTop - Top;
                Top = Math.Abs(dy) > 0.7 ? Top + dy * 0.22 : _targetTop;
                double dOp = _targetOpacity - Opacity;
                Opacity = Math.Abs(dOp) > 0.01 ? Opacity + dOp * 0.18 : _targetOpacity;
            };
            _animTimer.Start();

            _eqTimer = new DispatcherTimer { Interval = TimeSpan.FromMilliseconds(180) };
            _eqTimer.Tick += (_, _) =>
            {
                CompactClock.Text = DateTime.Now.ToString("HH:mm");
                if (_isPlaying && !_isMuted)
                {
                    EqBar1.Height = _rand.Next(4, 14);
                    EqBar2.Height = _rand.Next(5, 14);
                    EqBar3.Height = _rand.Next(4, 14);
                    EqBar4.Height = _rand.Next(4, 14);
                }
                else
                {
                    EqBar1.Height = 5; EqBar2.Height = 8; EqBar3.Height = 6; EqBar4.Height = 5;
                }
            };
            _eqTimer.Start();

            _tuckTimer = new DispatcherTimer { Interval = TimeSpan.FromMilliseconds(1900) };
            _tuckTimer.Tick += (_, _) =>
            {
                _tuckTimer.Stop();
                if (!IsMouseOver && _mode == "expanded")
                {
                    SetDrawer("none", false);
                    SetMode("compact");
                }
            };

            _spHideTimer = new DispatcherTimer { Interval = TimeSpan.FromSeconds(12) };
            _spHideTimer.Tick += (_, _) =>
            {
                _spHideTimer.Stop();
                if (!IsMouseOver && _mode == "spiritual") SetMode("compact");
            };

            _spScheduleTimer = new DispatcherTimer { Interval = TimeSpan.FromMinutes(Math.Max(1, _cfg.IntervalMin)) };
            _spScheduleTimer.Tick += (_, _) => ShowSpiritualCard(false);
            _spScheduleTimer.Start();

            var welcome = new DispatcherTimer { Interval = TimeSpan.FromSeconds(10) };
            welcome.Tick += (_, _) => { welcome.Stop(); ShowSpiritualCard(false); };
            welcome.Start();

            MouseEnter += (_, _) =>
            {
                if (DateTime.UtcNow < _suppressHoverUntil) return;
                _tuckTimer.Stop();
                _spHideTimer.Stop();
                if (_mode == "compact") SetMode("expanded");
                else _targetOpacity = 0.98;
            };
            MouseLeave += (_, _) =>
            {
                if (_mode == "expanded") { _tuckTimer.Stop(); _tuckTimer.Start(); }
                else if (_mode == "spiritual") { _spHideTimer.Interval = TimeSpan.FromSeconds(5); _spHideTimer.Stop(); _spHideTimer.Start(); }
            };
            MouseLeftButtonDown += IslandWindow_MouseLeftButtonDown;
            Closing += (_, e) => { if (!_forceClose) { e.Cancel = true; SetDrawer("none", false); SetMode("compact"); } };

            var wa = SystemParameters.WorkArea;
            Left = _cfg.Dock == "right" ? wa.Right - 30 : wa.Left - 28;
            Opacity = _cfg.GhostOpacity;
            _topMostTimer = new DispatcherTimer { Interval = TimeSpan.FromSeconds(3) };
            _topMostTimer.Tick += (_, _) => EnforceAlwaysOnTopOverFolders();
            _topMostTimer.Start();
            SourceInitialized += (_, _) => EnforceAlwaysOnTopOverFolders();
            Deactivated += (_, _) => EnforceAlwaysOnTopOverFolders();

            SetMode("compact");
        }

        public void ForceClose()
        {
            _forceClose = true;
            _animTimer.Stop();
            _eqTimer.Stop();
            _spScheduleTimer.Stop();
            _topMostTimer.Stop();
            Close();
        }

        private void LoadConfigAndReminders()
        {
            if (File.Exists(_cfgPath))
            {
                try
                {
                    var loaded = JsonSerializer.Deserialize<IslandConfig>(File.ReadAllText(_cfgPath));
                    if (loaded != null) _cfg = loaded;
                }
                catch { }
            }
            string today = DateTime.Now.ToString("yyyy-MM-dd");
            if (_cfg.ReadDay != today) { _cfg.ReadDay = today; _cfg.ReadToday = 0; }

            OpacitySlider.Value = Math.Round(_cfg.GhostOpacity * 100);
            OpacityPctTxt.Text = $"{Math.Round(_cfg.GhostOpacity * 100)}%";
            BtnInterval.Content = $"⏱ ذِكر كل {_cfg.IntervalMin} د";
            BtnSwitchEdge.Content = GetDockLabel(_cfg.Dock);

            _syncingChecks = true;
            ChkStartWithWin.IsChecked = App.IsStartWithWindowsEnabled();
            ChkSmartPause.IsChecked = _cfg.SmartAutoPause;
            _syncingChecks = false;
            _main.SetSmartAutoPause(_cfg.SmartAutoPause);
            UpdateStatsLabel();

            string remPath = Path.Combine(AppContext.BaseDirectory, "reminders.json");
            if (File.Exists(remPath))
            {
                try
                {
                    var list = JsonSerializer.Deserialize<List<ReminderItem>>(File.ReadAllText(remPath));
                    if (list != null) _reminders.AddRange(list);
                }
                catch { }
            }
        }

        public void SyncStartupCheckbox()
        {
            _syncingChecks = true;
            ChkStartWithWin.IsChecked = App.IsStartWithWindowsEnabled();
            _syncingChecks = false;
        }

        private void SaveCfg()
        {
            try { File.WriteAllText(_cfgPath, JsonSerializer.Serialize(_cfg)); } catch { }
        }

        private void UpdateStatsLabel()
        {
            StatsLineTxt.Text = $"📿 {_tasbihToday}  •  📖 {_cfg.ReadToday}";
        }

        private void UpdateVolumeUI()
        {
            _syncingVolFromWeb = true;
            VolSlider.Value = _isMuted ? 0 : _volume;
            _syncingVolFromWeb = false;

            int shownVol = _isMuted ? 0 : _volume;
            VolPctTxt.Text = $"{shownVol}%";
            string geomStr = (_isMuted || shownVol == 0)
                ? "M16.5,12C16.5,11.33 15.48,8.71 14,7.97V10.18L16.45,12.63C16.48,12.43 16.5,12.22 16.5,12ZM4.27,3L3,4.27L7.73,9H3V15H7L12,20V13.27L16.25,17.53C15.58,18.04 14.83,18.46 14,18.7V20.77C15.38,20.45 16.63,19.82 17.68,18.96L19.73,21L21,19.73L12,10.73L4.27,3ZM12,4L9.91,6.09L12,8.18V4Z"
                : "M3,9V15H7L12,20V4L7,9H3ZM16.5,12C16.5,11.33 15.48,8.71 14,7.97V16.02C15.48,15.29 16.5,13.77 16.5,12Z";
            var volGeom = Geometry.Parse(geomStr);
            if (MuteIconPath != null) MuteIconPath.Data = volGeom;
            if (VolMuteInnerPath != null) VolMuteInnerPath.Data = volGeom;
        }

        private void UpdateTasbihUI()
        {
            BtnTasbihPhrase.Content = $"📿 {_tasbihPhrase} ▾";
            TasbihTodayTxt.Text = $"اليوم: {_tasbihToday}";
            string targetTxt = _tasbihTarget > 0 ? $"{_tasbihCount} / {_tasbihTarget}" : $"{_tasbihCount}";
            BtnTasbihTapMain.Content = $"اضغط للتسبيح  •  {targetTxt}";
            UpdateStatsLabel();
        }

        private void UpdateFocusButtonsUI()
        {
            BtnAmbientQuick.Content = _ambientMode switch
            {
                "rain" => "مطر",
                "ocean" => "بحر",
                "warm" => "دافئ",
                _ => "خلفية صوت"
            };
            BtnAmbientQuick.BorderBrush = _ambientMode != "off"
                ? new SolidColorBrush(Color.FromRgb(16, 185, 129))
                : new SolidColorBrush(Color.FromRgb(42, 58, 84));

            BtnSleepQuick.Content = string.IsNullOrWhiteSpace(_sleepRemaining)
                ? "مؤقت نوم"
                : $"⏱️ {_sleepRemaining}";
            BtnSleepQuick.BorderBrush = !string.IsNullOrWhiteSpace(_sleepRemaining)
                ? new SolidColorBrush(Color.FromRgb(245, 158, 11))
                : new SolidColorBrush(Color.FromRgb(42, 58, 84));

            BtnRecordQuick.Content = _isRecording
                ? $"⏹ {_recordDuration}"
                : "تسجيل";
            BtnRecordQuick.Background = _isRecording
                ? new SolidColorBrush(Color.FromRgb(127, 29, 29))
                : new SolidColorBrush(Color.FromRgb(18, 28, 46));
            BtnRecordQuick.BorderBrush = _isRecording
                ? new SolidColorBrush(Color.FromRgb(239, 68, 68))
                : new SolidColorBrush(Color.FromRgb(42, 58, 84));
        }

        private void RebuildFavoritesList()
        {
            FavoritesListPanel.Children.Clear();
            if (_favorites.Count == 0)
            {
                FavoritesListPanel.Children.Add(new TextBlock
                {
                    Text = "أضف قنوات إلى المفضلة ⭐ للوصول السريع هنا",
                    Foreground = Brushes.SlateGray,
                    FontSize = 11.5,
                    HorizontalAlignment = HorizontalAlignment.Center,
                    Margin = new Thickness(0, 6, 0, 6)
                });
                return;
            }

            var style = (Style)FindResource("FavRowBtn");
            foreach (var fav in _favorites)
            {
                var btn = new Button
                {
                    Content = $"{fav.Emoji}  {fav.Name}",
                    Style = style,
                    Tag = fav.Id
                };
                btn.Click += (s, _) =>
                {
                    if (s is Button b && b.Tag is string stId)
                    {
                        _main.SendHostCommand("playStationById", stId);
                        SetDrawer("none");
                    }
                };
                FavoritesListPanel.Children.Add(btn);
            }
        }

        private void SetDrawer(string drawer, bool refreshLayout = true)
        {
            _activeDrawer = drawer;
            FavoritesDrawer.Visibility = drawer == "favs" ? Visibility.Visible : Visibility.Collapsed;
            VolumeDrawer.Visibility = drawer == "volume" ? Visibility.Visible : Visibility.Collapsed;
            TasbihDrawer.Visibility = drawer == "tasbih" ? Visibility.Visible : Visibility.Collapsed;
            SettingsDrawer.Visibility = drawer == "settings" ? Visibility.Visible : Visibility.Collapsed;
            if (drawer == "favs") RebuildFavoritesList();
            if (refreshLayout && _mode == "expanded") SetMode("expanded");
        }

        public void ApplyLiveState(RadioStateDto dto)
        {
            _isPlaying = dto.IsPlaying;
            _isMuted = dto.Muted;
            _volume = Math.Max(0, Math.Min(100, dto.Volume));
            _tasbihToday = dto.Tasbih;
            _tasbihCount = dto.TasbihCount;
            _tasbihTarget = dto.TasbihTarget;
            if (!string.IsNullOrWhiteSpace(dto.TasbihPhrase)) _tasbihPhrase = dto.TasbihPhrase;

            _ambientMode = dto.AmbientMode;
            _sleepRemaining = dto.SleepRemaining;
            _isRecording = dto.IsRecording;
            _recordDuration = dto.RecordDuration;

            StationNameTxt.Text = dto.Name;
            StatusTxt.Text = string.IsNullOrWhiteSpace(dto.Status) ? "متزامن مع البرنامج 🟢" : dto.Status;
            ExpArtEmoji.Text = dto.Emoji;
            CompactEmoji.Text = dto.Emoji;
            if (PlayIconPath != null) PlayIconPath.Data = Geometry.Parse(dto.IsPlaying ? "M6,19H10V5H6V19ZM14,5V19H18V5H14Z" : "M8,5V19L19,12Z");

            if (!string.IsNullOrWhiteSpace(dto.NextPrayerShort))
            {
                CompactPrayerTxt.Text = dto.NextPrayerShort;
                FooterPrayerTxt.Text = $"🕌 {dto.NextPrayerShort}";
            }

            if (dto.Favorites.Count > 0)
            {
                string sig = string.Join("|", dto.Favorites.ConvertAll(x => x.Id));
                if (sig != _lastFavsSignature)
                {
                    _lastFavsSignature = sig;
                    _favorites = dto.Favorites;
                    if (_activeDrawer == "favs") RebuildFavoritesList();
                }
            }

            UpdateVolumeUI();
            UpdateTasbihUI();
            UpdateFocusButtonsUI();
        }

        public void NotifyUpdateAvailable(string newTag, string url, string directExeUrl = "")
        {
            _hasUpdateBanner = true;
            _updateUrl = url;
            _updateDirectExeUrl = directExeUrl;
            UpdateBannerTxt.Text = $"🚀 تحديث جديد ({newTag}) متاح الآن!";
            UpdateBanner.Visibility = Visibility.Visible;
            if (_mode == "expanded") SetMode("expanded");
        }

        public void ShowPrayerAlertCard(string kind, string prayerName, string message)
        {
            _currentSp = null;
            SpTagTxt.Text = kind == "pre" ? $"🕌 اقترب أذان {prayerName}" : $"🕌 حان موعد أذان {prayerName}";
            SpRefTxt.Text = DateTime.Now.ToString("HH:mm");
            SpBodyTxt.Text = string.IsNullOrWhiteSpace(message) ? $"حان الآن موعد أذان {prayerName}" : message;
            BtnSpRead.Content = "✓ حسناً";
            BtnSpNext.Visibility = Visibility.Collapsed;
            BtnSpCopy.Visibility = Visibility.Collapsed;

            _tuckTimer.Stop();
            SetMode("spiritual");
            _spHideTimer.Interval = TimeSpan.FromSeconds(18);
            _spHideTimer.Stop();
            _spHideTimer.Start();
        }

        private static string GetDockLabel(string dock) => dock switch
        {
            "right" => "📌 يمين",
            "top" => "📌 أعلى",
            "bottom" => "📌 أسفل",
            _ => "📌 يسار"
        };

        private void SetMode(string newMode)
        {
            _mode = newMode;
            var wa = SystemParameters.WorkArea;
            CompactPill.Visibility = newMode == "compact" ? Visibility.Visible : Visibility.Collapsed;
            ExpandedPanel.Visibility = newMode == "expanded" ? Visibility.Visible : Visibility.Collapsed;
            SpiritualPanel.Visibility = newMode == "spiritual" ? Visibility.Visible : Visibility.Collapsed;

            bool isHorizEdge = _cfg.Dock == "top" || _cfg.Dock == "bottom";

            if (newMode == "compact")
            {
                _targetOpacity = _cfg.GhostOpacity;
                if (isHorizEdge)
                {
                    Width = 232; Height = 46;
                    CompactStack.Orientation = Orientation.Horizontal;
                    CompactEqStack.Margin = new Thickness(8, 0, 0, 0);
                    CompactEqStack.VerticalAlignment = VerticalAlignment.Center;
                    CompactClock.Margin = new Thickness(8, 0, 0, 0);
                    CompactClock.VerticalAlignment = VerticalAlignment.Center;
                    CompactPrayerTxt.Margin = new Thickness(8, 0, 0, 0);
                    CompactPrayerTxt.VerticalAlignment = VerticalAlignment.Center;
                    CompactPrayerTxt.MaxWidth = 84;
                    CompactPill.Padding = new Thickness(12, 4, 12, 4);
                    _targetLeft = wa.Left + (wa.Width - Width) / 2;
                    if (_cfg.Dock == "top")
                    {
                        _targetTop = wa.Top;
                        CompactPill.CornerRadius = new CornerRadius(0, 0, 20, 20);
                    }
                    else
                    {
                        _targetTop = wa.Bottom - Height;
                        CompactPill.CornerRadius = new CornerRadius(20, 20, 0, 0);
                    }
                }
                else
                {
                    Width = 60; Height = 134;
                    CompactStack.Orientation = Orientation.Vertical;
                    CompactEqStack.Margin = new Thickness(0, 7, 0, 0);
                    CompactEqStack.VerticalAlignment = VerticalAlignment.Bottom;
                    CompactClock.Margin = new Thickness(0, 5, 0, 0);
                    CompactClock.VerticalAlignment = VerticalAlignment.Center;
                    CompactPrayerTxt.Margin = new Thickness(0, 2, 0, 0);
                    CompactPrayerTxt.MaxWidth = 50;
                    CompactPill.Padding = new Thickness(5, 9, 5, 9);
                    double topPos = wa.Top + (wa.Height - Height) * _cfg.TopRatio;
                    _targetTop = Math.Max(wa.Top + 10, Math.Min(wa.Bottom - Height - 10, topPos));
                    if (_cfg.Dock == "right")
                    {
                        _targetLeft = wa.Right - 32;
                        CompactPill.CornerRadius = new CornerRadius(18, 0, 0, 18);
                    }
                    else
                    {
                        _targetLeft = wa.Left - 26;
                        CompactPill.CornerRadius = new CornerRadius(0, 18, 18, 0);
                    }
                }
            }
            else if (newMode == "expanded")
            {
                Width = 392;
                int baseH = _hasUpdateBanner ? 268 : 226;
                Height = _activeDrawer switch
                {
                    "favs" => baseH + 158,
                    "volume" => baseH + 58,
                    "tasbih" => baseH + 98,
                    "settings" => baseH + 148,
                    _ => baseH
                };
                _targetOpacity = 0.98;
                if (isHorizEdge)
                {
                    _targetLeft = wa.Left + (wa.Width - Width) / 2;
                    _targetTop = _cfg.Dock == "top" ? wa.Top + 10 : wa.Bottom - Height - 10;
                }
                else
                {
                    _targetLeft = _cfg.Dock == "right" ? wa.Right - Width - 10 : wa.Left + 10;
                    double topPos = wa.Top + (wa.Height - Height) * _cfg.TopRatio;
                    _targetTop = Math.Max(wa.Top + 10, Math.Min(wa.Bottom - Height - 10, topPos));
                }
            }
            else
            {
                Width = 402; Height = 218;
                _targetOpacity = 0.98;
                if (isHorizEdge)
                {
                    _targetLeft = wa.Left + (wa.Width - Width) / 2;
                    _targetTop = _cfg.Dock == "top" ? wa.Top + 10 : wa.Bottom - Height - 10;
                }
                else
                {
                    _targetLeft = _cfg.Dock == "right" ? wa.Right - Width - 10 : wa.Left + 10;
                    double topPos = wa.Top + (wa.Height - Height) * _cfg.TopRatio;
                    _targetTop = Math.Max(wa.Top + 10, Math.Min(wa.Bottom - Height - 10, topPos));
                }
            }
        }

        private void IslandWindow_MouseLeftButtonDown(object sender, MouseButtonEventArgs e)
        {
            if (e.OriginalSource is Border or TextBlock)
            {
                try
                {
                    DragMove();
                    var wa = SystemParameters.WorkArea;
                    double distTop = Math.Abs(Top - wa.Top);
                    double distBottom = Math.Abs((Top + Height) - wa.Bottom);
                    if (distTop < 80) _cfg.Dock = "top";
                    else if (distBottom < 80) _cfg.Dock = "bottom";
                    else
                    {
                        _cfg.TopRatio = Math.Max(0.02, Math.Min(0.92, (Top - wa.Top) / Math.Max(1, wa.Height - Height)));
                        _cfg.Dock = (Left + Width / 2) > (wa.Left + wa.Width / 2) ? "right" : "left";
                    }
                    BtnSwitchEdge.Content = GetDockLabel(_cfg.Dock);
                    SaveCfg();
                    SetMode(_mode);
                }
                catch { }
            }
        }

        public void ShowSpiritualNow() => ShowSpiritualCard(true);

        public void ToggleDockEdge()
        {
            _cfg.Dock = _cfg.Dock switch
            {
                "left" => "right",
                "right" => "top",
                "top" => "bottom",
                _ => "left"
            };
            BtnSwitchEdge.Content = GetDockLabel(_cfg.Dock);
            SaveCfg();
            SetMode(_mode);
        }

        private static Color ParseHexColor(string hex, string fallbackHex)
        {
            try { return (Color)ColorConverter.ConvertFromString(hex); }
            catch { return (Color)ColorConverter.ConvertFromString(fallbackHex); }
        }

        public void ApplyThemePalette(string bgHex, string cardHex, string accentHex, string goldHex, string textHex, string mutedHex, bool isLight)
        {
            try
            {
                var bgC = ParseHexColor(bgHex, isLight ? "#F1F5F9" : "#051A18");
                var cardC = ParseHexColor(cardHex, isLight ? "#FFFFFF" : "#092926");
                var accC = ParseHexColor(accentHex, "#10B981");
                var goldC = ParseHexColor(goldHex, "#F59E0B");
                var txtC = ParseHexColor(textHex, isLight ? "#0F172A" : "#FFFFFF");
                var mutC = ParseHexColor(mutedHex, isLight ? "#475569" : "#94A3B8");

                var bgAlpha1 = Color.FromArgb(240, bgC.R, bgC.G, bgC.B);
                var bgAlpha2 = Color.FromArgb(234, cardC.R, cardC.G, cardC.B);
                var panelGrad = new LinearGradientBrush(bgAlpha1, bgAlpha2, new Point(0, 0), new Point(1, 1));
                var borderBrush = new SolidColorBrush(Color.FromArgb(145, accC.R, accC.G, accC.B));
                var goldBorder = new SolidColorBrush(Color.FromArgb(175, goldC.R, goldC.G, goldC.B));
                var drawerBg = new SolidColorBrush(Color.FromArgb(210, bgC.R, bgC.G, bgC.B));

                CompactPill.Background = panelGrad;
                CompactPill.BorderBrush = borderBrush;
                ExpandedPanel.Background = panelGrad;
                ExpandedPanel.BorderBrush = borderBrush;
                SpiritualPanel.Background = panelGrad;
                SpiritualPanel.BorderBrush = goldBorder;

                FavoritesDrawer.Background = drawerBg; FavoritesDrawer.BorderBrush = borderBrush;
                VolumeDrawer.Background = drawerBg; VolumeDrawer.BorderBrush = borderBrush;
                TasbihDrawer.Background = drawerBg; TasbihDrawer.BorderBrush = goldBorder;
                SettingsDrawer.Background = drawerBg; SettingsDrawer.BorderBrush = borderBrush;

                var accBrush = new SolidColorBrush(accC);
                var goldBrush = new SolidColorBrush(goldC);
                var txtBrush = new SolidColorBrush(txtC);
                var mutBrush = new SolidColorBrush(mutC);

                EqBar1.Background = accBrush; EqBar2.Background = goldBrush;
                EqBar3.Background = accBrush; EqBar4.Background = goldBrush;

                StationNameTxt.Foreground = txtBrush;
                StatusTxt.Foreground = mutBrush;
                CompactClock.Foreground = txtBrush;
                CompactPrayerTxt.Foreground = goldBrush;
                FooterPrayerTxt.Foreground = goldBrush;
                SpBodyTxt.Foreground = txtBrush;
                SpTagTxt.Foreground = goldBrush;
                SpRefTxt.Foreground = mutBrush;
                VolPctTxt.Foreground = accBrush;
                OpacityPctTxt.Foreground = accBrush;
                StatsLineTxt.Foreground = accBrush;
            }
            catch { }
        }

        private void ShowSpiritualCard(bool force)
        {
            if (!force && _mode == "expanded") return;
            if (_reminders.Count == 0) return;

            int idx = _rand.Next(0, _reminders.Count);
            if (idx == _lastSpIndex && _reminders.Count > 1) idx = (idx + 1) % _reminders.Count;
            _lastSpIndex = idx;
            _currentSp = _reminders[idx];

            SpTagTxt.Text = $"{_currentSp.icon} {_currentSp.tag}";
            SpRefTxt.Text = _currentSp.@ref;
            SpBodyTxt.Text = _currentSp.text;
            BtnSpRead.Content = "✓ قرأتها (ثواب)";
            BtnSpNext.Visibility = Visibility.Visible;
            BtnSpCopy.Visibility = Visibility.Visible;

            _tuckTimer.Stop();
            SetMode("spiritual");
            _spHideTimer.Interval = TimeSpan.FromSeconds(12);
            _spHideTimer.Stop();
            _spHideTimer.Start();
        }

        private void ApplyVolumeLocallyAndSend(int newVol)
        {
            _volume = Math.Max(0, Math.Min(100, newVol));
            _isMuted = _volume == 0;
            UpdateVolumeUI();
            _main.SendHostCommand("setVolume", _volume);
        }

        private void TitleArea_Click(object sender, MouseButtonEventArgs e) => SetDrawer(_activeDrawer == "favs" ? "none" : "favs");
        private void BtnFavsQuick_Click(object sender, RoutedEventArgs e) => SetDrawer(_activeDrawer == "favs" ? "none" : "favs");
        private void BtnAmbientQuick_Click(object sender, RoutedEventArgs e) => _main.SendHostCommand("setAmbient");
        private void BtnSleepQuick_Click(object sender, RoutedEventArgs e) => _main.SendHostCommand("cycleSleep");
        private void BtnRecordQuick_Click(object sender, RoutedEventArgs e) => _main.SendHostCommand("toggleRecord");

        private void BtnTuckNow_Click(object sender, RoutedEventArgs e) { _suppressHoverUntil = DateTime.UtcNow.AddMilliseconds(1800); SetDrawer("none", false); SetMode("compact"); Opacity = _cfg.GhostOpacity; }
        private void BtnPlay_Click(object sender, RoutedEventArgs e) => _main.SendHostCommand("toggle");
        private void BtnPrev_Click(object sender, RoutedEventArgs e) => _main.SendHostCommand("prev");
        private void BtnNext_Click(object sender, RoutedEventArgs e) => _main.SendHostCommand("next");
        private void BtnShowZikr_Click(object sender, RoutedEventArgs e) => ShowSpiritualCard(true);
        private void BtnOpenMain_Click(object sender, RoutedEventArgs e) => ((App)Application.Current).ShowMainWindow();
        private void BtnSwitchEdge_Click(object sender, RoutedEventArgs e) => ToggleDockEdge();

        private async void BtnDownloadUpdate_Click(object sender, RoutedEventArgs e)
        {
            if (_downloadingUpdate) return;
            if (!string.IsNullOrWhiteSpace(_updateDirectExeUrl))
            {
                _downloadingUpdate = true;
                BtnDownloadUpdate.Content = "⏳ جاري التحميل...";
                try
                {
                    string tempExe = Path.Combine(Path.GetTempPath(), "Younis-Radio-Setup-Update.exe");
                    using var http = new HttpClient { Timeout = TimeSpan.FromMinutes(4) };
                    http.DefaultRequestHeaders.UserAgent.ParseAdd("YounisRadioDesktop/11.3");
                    byte[] bytes = await http.GetByteArrayAsync(_updateDirectExeUrl);
                    await File.WriteAllBytesAsync(tempExe, bytes);
                    Process.Start(new ProcessStartInfo(tempExe) { Arguments = "/SILENT", UseShellExecute = true });
                    ((App)Application.Current).ExitApp();
                    return;
                }
                catch
                {
                    _downloadingUpdate = false;
                    BtnDownloadUpdate.Content = "تحديث الآن";
                }
            }
            if (!string.IsNullOrWhiteSpace(_updateUrl))
            {
                try { Process.Start(new ProcessStartInfo(_updateUrl) { UseShellExecute = true }); } catch { }
            }
        }

        private void BtnVolumeToggle_Click(object sender, RoutedEventArgs e) => SetDrawer(_activeDrawer == "volume" ? "none" : "volume");
        private void BtnMuteRightClick(object sender, MouseButtonEventArgs e) => _main.SendHostCommand("mute");
        private void BtnVolMuteInner_Click(object sender, RoutedEventArgs e) => _main.SendHostCommand("mute");
        private void BtnVolDown_Click(object sender, RoutedEventArgs e) => ApplyVolumeLocallyAndSend(_volume - 10);
        private void BtnVolUp_Click(object sender, RoutedEventArgs e) => ApplyVolumeLocallyAndSend(_volume + 10);
        private void VolSlider_ValueChanged(object sender, RoutedPropertyChangedEventArgs<double> e)
        {
            if (!IsLoaded || _syncingVolFromWeb) return;
            ApplyVolumeLocallyAndSend((int)Math.Round(e.NewValue));
        }
        private void VolumeArea_MouseWheel(object sender, MouseWheelEventArgs e)
        {
            int delta = e.Delta > 0 ? 5 : -5;
            ApplyVolumeLocallyAndSend(_volume + delta);
            e.Handled = true;
        }

        private void BtnTasbih_Click(object sender, RoutedEventArgs e) => SetDrawer(_activeDrawer == "tasbih" ? "none" : "tasbih");
        private void BtnTasbihTapMain_Click(object sender, RoutedEventArgs e)
        {
            _tasbihToday++;
            _tasbihCount++;
            if (_tasbihTarget > 0 && _tasbihCount >= _tasbihTarget) _tasbihCount = 0;
            UpdateTasbihUI();
            _main.SendHostCommand("tasbih");
        }
        private void BtnTasbihPhrase_Click(object sender, RoutedEventArgs e)
        {
            int idx = Array.IndexOf(_tasbihPhrases, _tasbihPhrase);
            _tasbihPhrase = _tasbihPhrases[(idx + 1) % _tasbihPhrases.Length];
            _tasbihCount = 0;
            UpdateTasbihUI();
            _main.SendHostCommand("tasbihPhrase", _tasbihPhrase);
        }
        private void BtnTasbihReset_Click(object sender, RoutedEventArgs e)
        {
            _tasbihCount = 0;
            UpdateTasbihUI();
            _main.SendHostCommand("tasbihReset");
        }

        private void BtnToggleSettings_Click(object sender, RoutedEventArgs e) => SetDrawer(_activeDrawer == "settings" ? "none" : "settings");
        private void OpacitySlider_ValueChanged(object sender, RoutedPropertyChangedEventArgs<double> e)
        {
            if (!IsLoaded) return;
            _cfg.GhostOpacity = Math.Round(e.NewValue / 100.0, 2);
            OpacityPctTxt.Text = $"{Math.Round(e.NewValue)}%";
            SaveCfg();
        }
        private void ChkStartWithWin_Changed(object sender, RoutedEventArgs e)
        {
            if (!IsLoaded || _syncingChecks) return;
            App.SetStartWithWindows(ChkStartWithWin.IsChecked == true);
            ((App)Application.Current).SyncTrayStartupCheck();
        }
        private void ChkSmartPause_Changed(object sender, RoutedEventArgs e)
        {
            if (!IsLoaded || _syncingChecks) return;
            _cfg.SmartAutoPause = ChkSmartPause.IsChecked == true;
            _main.SetSmartAutoPause(_cfg.SmartAutoPause);
            SaveCfg();
        }
        private void BtnInterval_Click(object sender, RoutedEventArgs e)
        {
            int cur = Array.IndexOf(_intervals, _cfg.IntervalMin);
            _cfg.IntervalMin = _intervals[(cur + 1) % _intervals.Length];
            BtnInterval.Content = $"⏱ ذِكر كل {_cfg.IntervalMin} د";
            _spScheduleTimer.Interval = TimeSpan.FromMinutes(_cfg.IntervalMin);
            SaveCfg();
        }

        private void BtnSpRead_Click(object sender, RoutedEventArgs e)
        {
            if (_currentSp != null)
            {
                _cfg.ReadToday++;
                UpdateStatsLabel();
                SaveCfg();
            }
            _suppressHoverUntil = DateTime.UtcNow.AddMilliseconds(1800);
            _spHideTimer.Stop();
            SetMode("compact");
            Opacity = _cfg.GhostOpacity;
        }
        private void BtnSpNext_Click(object sender, RoutedEventArgs e) => ShowSpiritualCard(true);
        private void BtnSpCopy_Click(object sender, RoutedEventArgs e)
        {
            if (_currentSp != null)
            {
                try { Clipboard.SetText($"{_currentSp.text} [{_currentSp.@ref}]"); } catch { }
            }
        }
        private void BtnSpClose_Click(object sender, RoutedEventArgs e) { _suppressHoverUntil = DateTime.UtcNow.AddMilliseconds(1800); _spHideTimer.Stop(); SetMode("compact"); Opacity = _cfg.GhostOpacity; }
    }
}
