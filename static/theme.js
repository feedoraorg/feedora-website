// The theme button in the header switches between light and dark. The site follows the system until then.
const systemDark = matchMedia('(prefers-color-scheme: dark)');

function savedTheme() {
  try {
    return localStorage.getItem('theme');
  } catch {
    return null; // storage is blocked: a choice lasts until the page closes
  }
}

/** Shows 'light' or 'dark', or the system's theme for anything else. */
function showTheme(theme) {
  const chosen = theme === 'light' || theme === 'dark';
  if (chosen) document.documentElement.dataset.theme = theme;
  else delete document.documentElement.dataset.theme;
  // The color of the browser's own bar.
  for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
    const { scheme } = meta.dataset;
    if (chosen) meta.media = scheme === theme ? 'all' : 'not all';
    else meta.media = `(prefers-color-scheme: ${scheme})`;
  }
}

showTheme(savedTheme());

document.addEventListener('click', ({ target }) => {
  if (!target.closest('.theme')) return;
  const system = systemDark.matches ? 'dark' : 'light';
  const shown = document.documentElement.dataset.theme ?? system;
  const next = shown === 'dark' ? 'light' : 'dark';
  // Back on the system's theme: follow it again, and keep nothing.
  showTheme(next === system ? null : next);
  try {
    if (next === system) localStorage.removeItem('theme');
    else localStorage.setItem('theme', next);
  } catch {}
});

// The Back button can bring back a page left before the last choice.
addEventListener('pageshow', ({ persisted }) => {
  if (persisted) showTheme(savedTheme());
});
