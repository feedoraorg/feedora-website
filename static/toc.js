// Marks the part being read in the list of a documentation page's headings. Without it, the list is plain links.
const tocLinks = [...document.querySelectorAll('.docs-toc a')];
if (tocLinks.length) {
  const headings = tocLinks.map((link) => document.getElementById(decodeURIComponent(link.hash.slice(1))));
  const mark = () => {
    const line = document.querySelector('.site-header').offsetHeight + 32;
    const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    let current = headings.findLastIndex((h) => h.getBoundingClientRect().top <= line);
    // At the end of the page, a short part can't reach the top: the one asked for if it shows, else the last.
    if (atEnd && scrollY > 0) {
      const asked = tocLinks.findIndex((link) => link.hash === location.hash);
      current = asked >= 0 && headings[asked].getBoundingClientRect().top >= 0 ? asked : headings.length - 1;
    }
    tocLinks.forEach((link, i) => {
      if (i === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  addEventListener('scroll', mark, { passive: true });
  addEventListener('resize', mark);
  addEventListener('hashchange', mark);
  mark();
}
