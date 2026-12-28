// The theme list in the header: System (the default), Light or Dark. Only a chosen Light or Dark is kept, in this browser.
function savedTheme() {
  try {
    const saved = localStorage.getItem('theme');
    return saved === 'light' || saved === 'dark' ? saved : 'system';
  } catch {
    return 'system'; // storage is blocked: a choice lasts until the page closes
  }
}

function showTheme(theme) {
  if (theme === 'system') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
  // The color of the browser's own bar.
  for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
    const { scheme } = meta.dataset;
    if (theme === 'system') meta.media = `(prefers-color-scheme: ${scheme})`;
    else meta.media = scheme === theme ? 'all' : 'not all';
  }
}

showTheme(savedTheme());

document.addEventListener('change', ({ target }) => {
  if (!target.matches('.theme select')) return;
  showTheme(target.value);
  try {
    if (target.value === 'system') localStorage.removeItem('theme');
    else localStorage.setItem('theme', target.value);
  } catch {}
});

// Also when the Back button brings back a page left before the last choice.
addEventListener('pageshow', () => {
  const theme = savedTheme();
  showTheme(theme);
  document.querySelector('.theme select').value = theme;
});
