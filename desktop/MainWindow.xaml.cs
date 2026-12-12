using System;
using System.IO;
using System.Text.Json;
using System.Windows;
using Microsoft.Web.WebView2.Core;
using WinForms = System.Windows.Forms;

namespace YounisRadioDesktop;

public partial class MainWindow : Window
{
    private WinForms.NotifyIcon? _trayIcon;
    private IslandWindow? _island;
    private bool _reallyExiting;

    public MainWindow()
    {
        InitializeComponent();
        SetupTrayIcon();
        SetupIsland();
        Loaded += MainWindow_Loaded;
        Closing += MainWindow_Closing;
    }

    private void SetupTrayIcon()
    {
        var icoPath = Path.Combine(AppContext.BaseDirectory, "app.ico");
        _trayIcon = new WinForms.NotifyIcon
        {
            Text = "يونس راديو v14.0",
            Visible = true,
            Icon = File.Exists(icoPath) ? new System.Drawing.Icon(icoPath) : System.Drawing.SystemIcons.Application
        };
        var menu = new WinForms.ContextMenuStrip();
        menu.Items.Add("فتح يونس راديو", null, (_, _) => RestoreMainWindow());
        menu.Items.Add("تشغيل / إيقاف مؤقت", null, (_, _) => SendHostCommand("toggle"));
        menu.Items.Add("القناة التالية", null, (_, _) => SendHostCommand("next"));
        menu.Items.Add("القناة السابقة", null, (_, _) => SendHostCommand("prev"));
        menu.Items.Add("إظهار / إخفاء الجزيرة العائمة", null, (_, _) => ToggleIsland());
        menu.Items.Add(new WinForms.ToolStripSeparator());
        menu.Items.Add("خروج نهائي", null, (_, _) =>
        {
            _reallyExiting = true;
            _island?.Close();
            if (_trayIcon != null) _trayIcon.Visible = false;
            System.Windows.Application.Current.Shutdown();
        });
        _trayIcon.ContextMenuStrip = menu;
        _trayIcon.DoubleClick += (_, _) => RestoreMainWindow();
    }

    private void SetupIsland()
    {
        _island = new IslandWindow();
        _island.CommandRequested += cmd => SendHostCommand(cmd);
        _island.RestoreRequested += RestoreMainWindow;
    }

    private void ToggleIsland()
    {
        Dispatcher.Invoke(() =>
        {
            if (_island == null) return;
            if (_island.IsVisible) _island.Hide();
            else _island.Show();
        });
    }

    private void RestoreMainWindow()
    {
        Dispatcher.Invoke(() =>
        {
            Show();
            WindowState = WindowState.Normal;
            Activate();
        });
    }

    private async void MainWindow_Loaded(object sender, RoutedEventArgs e)
    {
        var userData = Path.Combine(
            Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
            "YounisRadioDesktop",
            "WebView2Data"
        );
        var env = await CoreWebView2Environment.CreateAsync(null, userData);
        await WebView.EnsureCoreWebView2Async(env);

        var wwwroot = Path.Combine(AppContext.BaseDirectory, "wwwroot");
        WebView.CoreWebView2.SetVirtualHostNameToFolderMapping(
            "app.younisradio.local",
            wwwroot,
            CoreWebView2HostResourceAccessKind.Allow
        );

        WebView.CoreWebView2.Settings.IsStatusBarEnabled = false;
        WebView.CoreWebView2.Settings.AreDefaultContextMenusEnabled = true;

        WebView.CoreWebView2.PermissionRequested += (_, args) =>
        {
            if (args.PermissionKind == CoreWebView2PermissionKind.Geolocation ||
                args.PermissionKind == CoreWebView2PermissionKind.Notifications ||
                args.PermissionKind == CoreWebView2PermissionKind.ClipboardRead)
            {
                args.State = CoreWebView2PermissionState.Allow;
            }
        };

        WebView.CoreWebView2.WebMessageReceived += (_, args) => HandleWebMessage(args.WebMessageAsJson);
        WebView.Source = new Uri("https://app.younisradio.local/index.html");
    }

    private void HandleWebMessage(string rawJson)
    {
        try
        {
            using var doc = JsonDocument.Parse(rawJson);
            var root = doc.RootElement;
            var type = root.TryGetProperty("type", out var tProp) ? tProp.GetString() : "";
            if (!root.TryGetProperty("payload", out var payload)) return;

            if (type == "state")
            {
                var name = payload.TryGetProperty("name", out var nP) ? nP.GetString() ?? "" : "";
                var status = payload.TryGetProperty("status", out var sP) ? sP.GetString() ?? "" : "";
                var playing = payload.TryGetProperty("isPlaying", out var plP) && plP.GetBoolean();
                _island?.UpdateState(name, status, playing);
            }
            else if (type == "themeUpdate")
            {
                var card = payload.TryGetProperty("card", out var cP) ? cP.GetString() ?? "#0A2623" : "#0A2623";
                var acc = payload.TryGetProperty("accent", out var aP) ? aP.GetString() ?? "#27D99B" : "#27D99B";
                var txt = payload.TryGetProperty("text", out var txP) ? txP.GetString() ?? "#FFFFFF" : "#FFFFFF";
                _island?.ApplyTheme(card, acc, txt);
            }
            else if (type == "prayerAlert")
            {
                var title = payload.TryGetProperty("prayerName", out var pP) ? pP.GetString() ?? "تذكير الصلاة" : "تذكير الصلاة";
                var msg = payload.TryGetProperty("message", out var mP) ? mP.GetString() ?? "" : "";
                _trayIcon?.ShowBalloonTip(6000, title, msg, WinForms.ToolTipIcon.Info);
            }
        }
        catch { }
    }

    private void SendHostCommand(string cmd, object? value = null)
    {
        Dispatcher.Invoke(() =>
        {
            if (WebView.CoreWebView2 == null) return;
            var msg = JsonSerializer.Serialize(new { cmd, value });
            WebView.CoreWebView2.PostWebMessageAsJson(msg);
        });
    }

    private void MainWindow_Closing(object? sender, System.ComponentModel.CancelEventArgs e)
    {
        if (!_reallyExiting)
        {
            e.Cancel = true;
            Hide();
            _island?.Show();
            _trayIcon?.ShowBalloonTip(3000, "يونس راديو v14.0", "التطبيق مستمر في العمل بالخلفية مع الجزيرة العائمة.", WinForms.ToolTipIcon.Info);
        }
    }
}
