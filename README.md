# Melyqra Tech — Next.js studio website

The Melyqra Tech public website is built with Next.js App Router, React, Tailwind CSS v4 and a static export deployed to Cloudflare Workers Assets.

## Stack

- Next.js 16 / React 19
- Tailwind CSS v4 via the official PostCSS integration
- TypeScript
- Cloudflare Workers Static Assets
- GitHub Actions build, test and production deployment

## Local development

```bash
npm install
npm run dev
```

## Build and verify

```bash
npm run build
npm test
```

The build exports the Next.js application to `out/`, stages the existing brand assets and legacy service/legal pages, and synchronizes the Worker fallback HTML. The Worker continues to serve the static export through its existing `ASSETS` binding.

## GEO foundation

The corporate site is the canonical company knowledge hub. `llms.txt` is published at the site root, organization structured data uses the stable `#organization` identifier, and product entities are linked to that publisher. Keep product names, public URLs and product status consistent with their live product sites. Do not list retired Melyqra Pay assets.

## Deployment

Production is deployed to the existing Cloudflare Worker `melyqra-main` on `https://melyqratech.site`. GitHub Actions deploys only after changes are merged to `main`; pull requests run the build and regression checks without changing production.

## Important boundaries

- Keep the `melyqra-main` Worker, its custom domain, and its `ASSETS` binding.
- Do not deploy this site to Netlify.
- The separate `blue-sagan/melyqra` repository is not this website; it is used for the Melyqra Guard AI CCTV analytics platform.
- Existing service pages and legal documents remain available. The retired payment-integration page redirects to the current software-development services page.
