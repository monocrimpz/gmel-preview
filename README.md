# GMEL — Grenland Maritime Elektro

Static, single-page Norwegian website for Grenland Maritime Elektro AS.
No build step. Three files: `index.html`, `styles.css`, `script.js`.

## Preview locally

Just double-click `index.html`, or run a tiny static server:

```bash
# Python 3 (already on most systems)
python -m http.server 8080
# then open http://localhost:8080
```

```bash
# Or with Node
npx serve .
```

## Deploy

The site is plain static files — drop the folder anywhere that serves HTML.

### Cloudflare Pages (free, fast, custom domain)
1. Go to https://dash.cloudflare.com → Workers & Pages → Create → Pages → **Direct Upload**.
2. Drag the whole project folder (or zip it first).
3. Done. Add your custom domain (e.g. `gmel.no`) under the project's **Custom domains** tab.

### Netlify (drag-and-drop)
1. Go to https://app.netlify.com/drop
2. Drag the project folder.
3. Done. Custom domain via Site settings → Domain management.

### GitHub Pages
1. Push the folder to a repo, e.g. `gmel-site`.
2. Repo → Settings → Pages → Source: `main` branch, root.
3. Site goes live at `https://<user>.github.io/gmel-site/`.

### Existing host (FTP/SFTP)
Upload `index.html`, `styles.css`, `script.js` to the web root. That's it.

## Editing copy

All Norwegian text lives directly in `index.html`. Search for the section
you want to edit (e.g. `<!-- HERO -->`, `<!-- TJENESTER -->`) and rewrite
inline. No templates, no framework — what you see is what ships.

## What's where

- **Hero canvas animation** — `script.js`, the `layers` array. Tweak `amp`,
  `freq`, `speed`, `color` to change the wave personality.
- **Brand colors** — `styles.css`, top of file under `:root`. The accent is
  `--accent` (electric cyan) with `--gold` as the warm secondary.
- **Fonts** — Space Grotesk (display) + Inter (body), loaded from Google Fonts.

## Accessibility

- Skip link, semantic landmarks, `aria-label`s on icon-only links.
- Honors `prefers-reduced-motion`: hero canvas stops, scroll reveals disable.
- Color contrast on the dark theme passes WCAG AA for body and headings.

## Browser support

Modern evergreen browsers (Chrome, Edge, Firefox, Safari).
Uses `IntersectionObserver`, CSS custom properties, `backdrop-filter`.
