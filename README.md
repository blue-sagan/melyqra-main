# MelyqraTech — Studio Site

Static landing page with PWA support.

## Deploy

Drop these files on any static host at the domain root (Netlify, GitHub Pages,
Cloudflare Pages, S3, etc.). No build step.

## Included

- `index.html` — the landing page (images embedded, works standalone)
- `manifest.webmanifest` — installable app manifest
- `sw.js` — service worker: offline app shell
- `icons/` — app icons from the brand mark

## Notes

- The manifest uses root paths (`start_url: "/"`). If deployed under a
  subpath, update `start_url`, `scope` and `id` in `manifest.webmanifest`.
- The service worker only registers over HTTP(S), not `file://`.
