# MelyqraTech — Studio Site

Premium single-page studio site with PWA support, built as a static site with no
build step.

## Structure

- `index.html` — the landing page (hero, credibility, products, capabilities,
  why, process, technology, contact, footer)
- `404.html` — custom not-found page
- `privacy.html`, `terms.html` — legal pages
- `assets/css/style.css` — the design system and components
- `assets/js/app.js` — interactions, scroll reveal, animated hero network,
  animated stats, contact form
- `assets/img/` — real product screenshots (iHotel, Melyqra)
- `icons/` — app icons generated from the brand mark
- `manifest.webmanifest` — installable app manifest
- `sw.js` — service worker: offline app shell

## Deploy

Drop these files on any static host at the domain root (Netlify, GitHub Pages,
Cloudflare Pages, S3, etc.). No build step. Root paths are used
(`start_url: "/"`), so the site is meant to be served from the domain root.

## Notes

- The service worker only registers over HTTP(S), not `file://`.
- Product links (`ihotel.melyqratech.site`, `melyqra.melyqratech.site`) and the
  WhatsApp contact are preserved from the original site.
- Animations respect `prefers-reduced-motion`.
