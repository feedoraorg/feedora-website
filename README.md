# feedora-website

Source of [feedora.org](https://feedora.org): the homepage and the documentation of Feedora, built with [Zola](https://www.getzola.org/) into plain static HTML and CSS.

- `templates/`: the pages' HTML (Tera templates): `base.html` (head, header, footer), `index.html` (the homepage), `docs/` (documentation pages), `404.html`.
- `static/`: `_headers` (the response headers Cloudflare Pages adds: HSTS, a CSP that allows only the site's own files, and the usual hardening headers; a change to the site that needs an inline script or another origin must change it too), `site.css`, four small optional scripts, `theme.js` (the light or dark theme chosen in the header), `copy.js` (Copy buttons on code), `toc.js` (marks the part of a documentation page being read) and `replay.js` (a click on the logo plays its animation again), the favicon and the self-hosted Noto Sans font (SIL Open Font License, `static/fonts/OFL.txt`).
- `content/docs/`: not stored here. The documentation is Markdown in the code repository's `docs/`; `tools/fetch_docs.py` copies it in before a build, from the latest release when the site is deployed, with the day of each page's last commit, which the page shows.
- `version.txt` and `released.txt`: not stored here. `tools/fetch_docs.py` writes Feedora's version and release day there, from the code repository's `backend/pyproject.toml` and `CHANGELOG.md`, and the home page shows them. Run the Deploy workflow after each release.

The site makes no request to another site, sets no cookie and has no analytics. The theme button keeps a choice of light or dark in the visitor's browser; the default, system, keeps nothing.

## Build

With Zola 0.23.6, the version the templates are written for, and the code repository cloned next to this one:

```sh
python3 tools/fetch_docs.py ../feedora/docs
zola serve      # preview at http://127.0.0.1:1111, reloads on save
zola build      # the site in public/
```

## License

Free software under the [GNU Affero General Public License v3.0](LICENSE), like Feedora itself. The Noto Sans font keeps its own license, the [SIL Open Font License](static/fonts/OFL.txt).
