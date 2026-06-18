# Workshop landing site

A standalone, static landing page for the **AI Driven Development with Cursor**
workshop, styled with an Apple.com-inspired theme: clean typography, generous
whitespace, a translucent sticky navigation bar, subtle grays, a blue accent,
and full light/dark mode support.

## Why this exists

The workshop content under `content/` is rendered by AWS Workshop Studio, whose
visual theme is controlled by the platform and cannot be customized from this
repository. This `site/` directory provides a self-contained marketing-style
landing page whose look and feel you fully control.

## Preview locally

It is plain HTML and CSS — no build step required. Either open the file directly:

```bash
open site/index.html
```

or serve the folder:

```bash
cd site && python3 -m http.server 8000
# then visit http://localhost:8000
```

## Files

- `index.html` — page markup, content sourced from `content/index.en.md`
- `styles.css` — the Apple.com-inspired theme
