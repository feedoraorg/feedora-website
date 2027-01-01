// The theme button in the header: system (the default), light or dark. Only light or dark is kept, in this browser.
const root = document.documentElement;
const systemDark = matchMedia('(prefers-color-scheme: dark)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const touch = matchMedia('(pointer: coarse)');

function savedTheme() {
  try {
    const saved = localStorage.getItem('theme');
    return saved === 'light' || saved === 'dark' ? saved : 'system';
  } catch {
    return 'system'; // storage is blocked: a choice lasts until the page closes
  }
}

function saveTheme(theme) {
  try {
    if (theme === 'system') localStorage.removeItem('theme');
    else localStorage.setItem('theme', theme);
  } catch {}
}

const systemTheme = () => (systemDark.matches ? 'dark' : 'light');
const opposite = (theme) => (theme === 'dark' ? 'light' : 'dark');

function showTheme(theme) {
  if (theme === 'system') delete root.dataset.theme;
  else root.dataset.theme = theme;
  // The color of the browser's own bar.
  for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
    const { scheme } = meta.dataset;
    if (theme === 'system') meta.media = `(prefers-color-scheme: ${scheme})`;
    else meta.media = scheme === theme ? 'all' : 'not all';
  }
  const button = document.querySelector('.theme');
  if (button) button.title = button.ariaLabel = `Theme: ${theme}`;
}

let transition; // the last reveal

/** Shows the chosen theme in a circle that grows from the button (site.css stops the browser's own fade). */
async function reveal(button) {
  const box = button.getBoundingClientRect();
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  try {
    // The choice at that moment: a later press may already have changed it.
    transition = document.startViewTransition(() => showTheme(theme));
    await transition.ready;
  } catch {
    return; // skipped, by a second click for example: the theme has changed all the same
  }
  root.animate(
    { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
    { duration: 500, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' },
  );
}

let theme = savedTheme();
showTheme(theme);

document.addEventListener('click', ({ target }) => {
  const button = target.closest('.theme');
  if (!button) return;
  const before = theme === 'system' ? systemTheme() : theme;
  // From system to the other theme first, so that the first press always shows; then the system's own, then system.
  if (theme === 'system') theme = opposite(systemTheme());
  else if (theme === systemTheme()) theme = 'system';
  else theme = systemTheme();
  saveTheme(theme);
  const after = theme === 'system' ? systemTheme() : theme;
  // A phone's browser hides the top bar and moves a scrolled page for the length of a view transition: switch at once there.
  const jumps = touch.matches && scrollY > 0;
  if (after !== before && document.startViewTransition && !reducedMotion.matches && !jumps) reveal(button);
  else showTheme(theme);
});

// During a reveal the browser gives every click to the page's root: end the reveal, and pass the click on.
document.addEventListener('click', (event) => {
  if (event.target !== root) return;
  transition?.skipTransition();
  const meant = document.elementFromPoint(event.clientX, event.clientY)?.closest('a, button');
  meant?.dispatchEvent(new MouseEvent('click', event));
});

// The button's name, once it is there. Also when the Back button brings back a page left before the last choice.
addEventListener('pageshow', ({ persisted }) => {
  if (persisted) theme = savedTheme();
  showTheme(theme);
});
