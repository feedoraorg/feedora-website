# feedora-website

Source of [feedora.org](https://feedora.org): the homepage and the documentation of Feedora, built with [Zola](https://www.getzola.org/) into plain static HTML and CSS.

- `templates/`: the pages' HTML (Tera templates): `base.html` (head, header, footer), `index.html` (the homepage), `docs/` (documentation pages), `404.html`.
- `static/`: `_headers` (the response headers Cloudflare Pages adds: HSTS, a CSP that allows only the site's own files, and the usual hardening headers; a change to the site that needs an inline script or another origin must change it too), `site.css`, `copy.js` (the one optional script: Copy buttons on code), the favicon and the self-hosted Noto Sans font (SIL Open Font License, `static/fonts/OFL.txt`).
- `content/docs/`: not stored here. The documentation is Markdown in the code repository's `docs/`; `tools/fetch_docs.py` copies it in before a build.

The site makes no request to another site, sets no cookie and has no analytics.

## Build

With Zola 0.23.6, the version the templates are written for, and the code repository cloned next to this one:

```sh
python3 tools/fetch_docs.py ../feedora/docs
zola serve      # preview at http://127.0.0.1:1111, reloads on save
zola build      # the site in public/
```
