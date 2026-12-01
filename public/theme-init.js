(function () {
  try {
    var saved = localStorage.getItem('portfolio_theme');
    document.documentElement.dataset.theme =
      saved === 'light' || saved === 'dark' ? saved : 'dark';
  } catch (e) {
    document.documentElement.dataset.theme = 'dark';
  }
})();
