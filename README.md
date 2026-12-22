# Melyqra Tech — Next.js studio website

The Melyqra Tech public website is built with Next.js App Router, React, Tailwind CSS v4 and a static export deployed to Cloudflare Workers Assets.

## Stack

- Next.js 15 / React 19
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

## Deployment

Production is deployed to the existing Cloudflare Worker `melyqra-main` on `https://melyqratech.site`. GitHub Actions deploys only after changes are merged to `main`; pull requests run the build and regression checks without changing production.

## Important boundaries

- Keep the `melyqra-main` Worker, its custom domain, and its `ASSETS` binding.
- Do not deploy this site to Netlify.
- The separate `blue-sagan/melyqra` repository is not this website; it is used for the Melyqra Guard Rust/CCTV security analytics project.
- Existing service pages and legal documents remain available. The retired payment-integration page redirects to the current software-development services page.
