# Project Guidelines — Ortizoal/lodonuatsuortiz

Static HTML/CSS/JS portfolio site for **Ortiz Atsu Lodonu** (`https://ortizatsulodonu.site/`).

## Contact Source of Truth
- **Phone:** `020 677 8550` / `+233 206 778 550` (`tel:+233206778550`)
- **Email:** `latsuortiz@gmail.com`
- **WhatsApp:** `https://wa.me/233538954111`
- Keep `index.html`, `portfolio-script.js` (clipboard handler, Tranquility chatbot, printable CV), and `llms.txt` in sync when updating contact info or featured projects.

## Security & CSP
- `index.html` enforces a strict Content-Security-Policy (`script-src 'self'`).
- Do **not** introduce inline `<script>` blocks or inline event handlers (`onclick=...`), including inside `window.open()` generated documents (trigger print/behavior from `portfolio-script.js`).

## Accessibility
- Keep page sections inside a single `<main>` landmark.
- Use native `<button type="button">` elements for interactive controls (never clickable `<div>` elements or nested buttons).
- Provide `aria-label` on icon-only links, inputs without visible `<label>`, and icon-only buttons.

## Assets & Performance
- Keep images optimized (target under ~350 KB per photo/screenshot) and add `loading="lazy"` to off-screen/gallery images.
- Avoid introducing duplicate legacy HTML files (the site is driven solely by `index.html`).
