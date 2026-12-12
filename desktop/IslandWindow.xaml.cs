using System;
using System.Windows;
using System.Windows.Input;
using System.Windows.Media;

namespace YounisRadioDesktop;

public partial class IslandWindow : Window
{
    public event Action<string>? CommandRequested;
    public event Action? RestoreRequested;

    public IslandWindow()
    {
        InitializeComponent();
        Loaded += (_, _) =>
        {
            var area = SystemParameters.WorkArea;
            Left = (area.Width - Width) / 2.0 + area.Left;
            Top = area.Top + 10;
        };
    }

    public void UpdateState(string title, string sub, bool isPlaying)
    {
        Dispatcher.Invoke(() =>
        {
            TitleText.Text = string.IsNullOrWhiteSpace(title) ? "يونس راديو v14.0" : title;
            SubText.Text = string.IsNullOrWhiteSpace(sub) ? (isPlaying ? "يبث الآن" : "متوقف مؤقتاً") : sub;
            PlayBtn.Content = isPlaying ? "⏸" : "▶";
        });
    }

    public void ApplyTheme(string cardHex, string accentHex, string textHex)
    {
        Dispatcher.Invoke(() =>
        {
            try
            {
                var bg = (System.Windows.Media.Color)System.Windows.Media.ColorConverter.ConvertFromString(cardHex);
                bg.A = 232;
                var acc = (System.Windows.Media.Color)System.Windows.Media.ColorConverter.ConvertFromString(accentHex);
                var txt = (System.Windows.Media.Color)System.Windows.Media.ColorConverter.ConvertFromString(textHex);

                IslandBorder.Background = new SolidColorBrush(bg);
                IslandBorder.BorderBrush = new SolidColorBrush(acc);
                TitleText.Foreground = new SolidColorBrush(txt);
                SubText.Foreground = new SolidColorBrush(acc);
                PlayBtn.Background = new SolidColorBrush(acc);
            }
            catch { }
        });
    }

    private void IslandBorder_MouseLeftButtonDown(object sender, MouseButtonEventArgs e)
    {
        if (e.ClickCount == 2) RestoreRequested?.Invoke();
        else try { DragMove(); } catch { }
    }

    private void PrevBtn_Click(object sender, RoutedEventArgs e) => CommandRequested?.Invoke("prev");
    private void PlayBtn_Click(object sender, RoutedEventArgs e) => CommandRequested?.Invoke("toggle");
    private void NextBtn_Click(object sender, RoutedEventArgs e) => CommandRequested?.Invoke("next");
    private void RestoreBtn_Click(object sender, RoutedEventArgs e) => RestoreRequested?.Invoke();
}
