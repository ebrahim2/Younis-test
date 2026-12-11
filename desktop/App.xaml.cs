using System;
using System.IO;
using System.Threading;
using System.Windows;
using Microsoft.Win32;
using Forms = System.Windows.Forms;
using Drawing = System.Drawing;

namespace YounisRadioDesktop
{
    public partial class App : Application
    {
        public const string AppVersionTag = "v12.0";
        private const string RunKeyPath = @"Software\Microsoft\Windows\CurrentVersion\Run";
        private const string RunValueName = "YounisRadioDesktop";

        private Mutex? _mutex;
        private MainWindow? _mainWindow;
        private IslandWindow? _islandWindow;
        private Forms.NotifyIcon? _trayIcon;
        private Forms.ToolStripMenuItem? _startupMenuItem;
        private bool _exiting;

        protected override void OnStartup(StartupEventArgs e)
        {
            base.OnStartup(e);

            _mutex = new Mutex(true, "Global\\YounisRadioDesktopExeV98", out bool createdNew);
            if (!createdNew)
            {
                Shutdown();
                return;
            }

            bool startMinimized = false;
            foreach (string arg in e.Args)
            {
                if (string.Equals(arg, "--minimized", StringComparison.OrdinalIgnoreCase))
                    startMinimized = true;
            }

            _mainWindow = new MainWindow();
            _islandWindow = new IslandWindow(_mainWindow);
            _mainWindow.AttachIsland(_islandWindow);

            SetupTrayIcon();

            _islandWindow.Show();
            if (!startMinimized)
            {
                _mainWindow.Show();
            }
            else
            {
                _mainWindow.ShowInTaskbar = false;
                _mainWindow.Opacity = 0;
                _mainWindow.Show();
                _mainWindow.Hide();
                _mainWindow.Opacity = 1;
                _mainWindow.ShowInTaskbar = true;
            }
        }

        public static bool IsStartWithWindowsEnabled()
        {
            try
            {
                using var key = Registry.CurrentUser.OpenSubKey(RunKeyPath, false);
                return key?.GetValue(RunValueName) != null;
            }
            catch
            {
                return false;
            }
        }

        public static bool SetStartWithWindows(bool enable)
        {
            try
            {
                using var key = Registry.CurrentUser.OpenSubKey(RunKeyPath, true);
                if (key == null) return false;
                if (enable)
                {
                    string exePath = Environment.ProcessPath ?? Path.Combine(AppContext.BaseDirectory, "YounisRadioDesktop.exe");
                    key.SetValue(RunValueName, $"\"{exePath}\" --minimized");
                }
                else
                {
                    key.DeleteValue(RunValueName, false);
                }
                return true;
            }
            catch
            {
                return false;
            }
        }

        public void SyncTrayStartupCheck()
        {
            if (_startupMenuItem != null)
            {
                _startupMenuItem.Checked = IsStartWithWindowsEnabled();
            }
        }

        private void SetupTrayIcon()
        {
            _trayIcon = new Forms.NotifyIcon
            {
                Text = "يونس راديو v12.0 — الجزيرة العائمة الشفافة",
                Visible = true
            };

            string icoPath = Path.Combine(AppContext.BaseDirectory, "app.ico");
            if (File.Exists(icoPath))
            {
                try { _trayIcon.Icon = new Drawing.Icon(icoPath); }
                catch { _trayIcon.Icon = Drawing.SystemIcons.Application; }
            }
            else
            {
                _trayIcon.Icon = Drawing.SystemIcons.Application;
            }

            var menu = new Forms.ContextMenuStrip();
            menu.Items.Add("📻 فتح نافذة الراديو الكاملة", null, (_, _) => ShowMainWindow());
            menu.Items.Add("▶ تشغيل / إيقاف (Ctrl+Alt+Space)", null, (_, _) => _mainWindow?.SendHostCommand("toggle"));
            menu.Items.Add("🔍 البحث السريع الطائر (Ctrl+Alt+K)", null, (_, _) => _mainWindow?.ToggleQuickSearch());
            menu.Items.Add("✨ عرض آية أو دعاء الآن", null, (_, _) => _islandWindow?.ShowSpiritualNow());
            menu.Items.Add("⇄ نقل الجزيرة (يمين / يسار)", null, (_, _) => _islandWindow?.ToggleDockEdge());

            _startupMenuItem = new Forms.ToolStripMenuItem("🚀 التشغيل التلقائي مع الويندوز")
            {
                CheckOnClick = true,
                Checked = IsStartWithWindowsEnabled()
            };
            _startupMenuItem.Click += (_, _) =>
            {
                SetStartWithWindows(_startupMenuItem.Checked);
                _islandWindow?.SyncStartupCheckbox();
            };
            menu.Items.Add(_startupMenuItem);

            menu.Items.Add(new Forms.ToolStripSeparator());
            menu.Items.Add("❌ إغلاق يونس راديو بالكامل", null, (_, _) => ExitApp());

            _trayIcon.ContextMenuStrip = menu;
            _trayIcon.DoubleClick += (_, _) => ShowMainWindow();
        }

        public void ShowMainWindow()
        {
            if (_mainWindow == null) return;
            _mainWindow.ShowInTaskbar = true;
            _mainWindow.Opacity = 1;
            _mainWindow.Show();
            if (_mainWindow.WindowState == WindowState.Minimized)
                _mainWindow.WindowState = WindowState.Normal;
            _mainWindow.Activate();
        }

        public void ExitApp()
        {
            if (_exiting) return;
            _exiting = true;
            try
            {
                if (_trayIcon != null)
                {
                    _trayIcon.Visible = false;
                    _trayIcon.Dispose();
                }
                _islandWindow?.ForceClose();
                _mainWindow?.ForceClose();
            }
            catch { }
            finally
            {
                _mutex?.ReleaseMutex();
                Shutdown();
            }
        }
    }
}
