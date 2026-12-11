using System;
using System.Collections.Generic;
using System.Linq;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Input;

namespace YounisRadioDesktop
{
    public class CatalogStationDto
    {
        public string Id { get; set; } = "";
        public string Name { get; set; } = "";
        public string Norm { get; set; } = "";
        public string Group { get; set; } = "";
        public string Emoji { get; set; } = "📻";
        public bool HasSurahs { get; set; }

        public override string ToString() => $"{Emoji}  {Name}   —   {Group}";
    }

    public partial class QuickSearchWindow : Window
    {
        private readonly MainWindow _main;
        private List<CatalogStationDto> _catalog = new();

        public QuickSearchWindow(MainWindow main)
        {
            InitializeComponent();
            _main = main;
            Deactivated += (_, _) => Hide();
        }

        public void SetCatalog(List<CatalogStationDto> items)
        {
            _catalog = items ?? new List<CatalogStationDto>();
        }

        public void OpenSpotlight()
        {
            if (_catalog.Count == 0) _main.SendHostCommand("requestCatalog");
            SearchBox.Text = "";
            RefreshResults("");
            Show();
            Activate();
            SearchBox.Focus();
        }

        private static string NormalizeArabic(string input)
        {
            if (string.IsNullOrWhiteSpace(input)) return "";
            return input
                .Trim()
                .ToLowerInvariant()
                .Replace("أ", "ا").Replace("إ", "ا").Replace("آ", "ا")
                .Replace("ة", "ه").Replace("ى", "ي").Replace("ؤ", "و").Replace("ئ", "ي");
        }

        private void RefreshResults(string query)
        {
            string q = NormalizeArabic(query);
            IEnumerable<CatalogStationDto> matches = string.IsNullOrEmpty(q)
                ? _catalog.Take(10)
                : _catalog.Where(s => s.Norm.Contains(q) || NormalizeArabic(s.Name).Contains(q)).Take(12);

            var list = matches.ToList();
            ResultsList.ItemsSource = list;
            if (list.Count > 0) ResultsList.SelectedIndex = 0;
        }

        private void PlaySelectedOrQuery()
        {
            if (ResultsList.SelectedItem is CatalogStationDto dto)
            {
                _main.SendHostCommand("playStationById", dto.Id);
                Hide();
                return;
            }
            string raw = SearchBox.Text.Trim();
            if (!string.IsNullOrWhiteSpace(raw))
            {
                _main.SendHostCommand("playQuery", raw);
                Hide();
            }
        }

        private void SearchBox_TextChanged(object sender, TextChangedEventArgs e) => RefreshResults(SearchBox.Text);

        private void SearchBox_PreviewKeyDown(object sender, KeyEventArgs e)
        {
            if (e.Key == Key.Escape) { Hide(); e.Handled = true; }
            else if (e.Key == Key.Down && ResultsList.Items.Count > 0)
            {
                ResultsList.SelectedIndex = (ResultsList.SelectedIndex + 1) % ResultsList.Items.Count;
                e.Handled = true;
            }
            else if (e.Key == Key.Up && ResultsList.Items.Count > 0)
            {
                ResultsList.SelectedIndex = (ResultsList.SelectedIndex - 1 + ResultsList.Items.Count) % ResultsList.Items.Count;
                e.Handled = true;
            }
            else if (e.Key == Key.Enter) { PlaySelectedOrQuery(); e.Handled = true; }
        }

        private void ResultsList_PreviewKeyDown(object sender, KeyEventArgs e)
        {
            if (e.Key == Key.Enter) { PlaySelectedOrQuery(); e.Handled = true; }
            else if (e.Key == Key.Escape) { Hide(); e.Handled = true; }
        }

        private void ResultsList_MouseDoubleClick(object sender, MouseButtonEventArgs e) => PlaySelectedOrQuery();
    }
}
