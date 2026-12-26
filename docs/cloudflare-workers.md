# Cloudflare Workers test deployment

This repository is prepared for a Workers Static Assets test deployment only.
It does not configure Cloudflare Pages, custom domains, or production routes.

## Local build and preview

```sh
npm ci
npm run build:static
npm run dev:static
```

The static build copies the 14 approved root pages and their referenced public
assets into `dist/`. It excludes source documentation and development files,
adds `noindex` metadata and an allow-all `robots.txt` so crawlers can read the
noindex directives, and does not copy
`assets/whitepapers/hoververse-market-evolution-thesis.pdf`. Links to that
pending-approval PDF, unavailable investor page, and production client portal
are made inert in the test output. `wrangler.jsonc` sets
`not_found_handling` to `none`, so missing paths return 404 rather than the
homepage.

## Workers Builds setup (after explicit deployment authorization)

1. In Cloudflare, select account `12ce912d730a5ca62e30fdb6b8ca0b57` and create a
   **Worker**, not a Pages project.
2. Connect this GitHub repository through Workers Builds. Grant GitHub access
   only to this repository and use the minimum Cloudflare permissions needed
   to deploy the Worker.
3. Configure the repository root as the project root and build only
   `chore/cloudflare-hoververse-info-test` for the initial test deployment.
4. Use `npm run build:static` as the build step, followed by
   `npx wrangler deploy --config wrangler.jsonc`. If the Workers Builds form
   has one command that performs both steps, use `npm run deploy:static`.
5. Confirm the deployment target is the Worker `hoververse-info-test` on
   `workers.dev`. Do not add a custom domain or route.

The Wrangler config contains the non-secret Cloudflare account ID; do not put
API tokens, credentials, or secrets in the repository or chat.

## Domain restrictions

Do not connect `hoververse.info` until domain ownership, DNS records, and
existing services have been checked and separate approval has been given.
Never connect `hoververse.ai`; its WordPress/Kinsta production site and
infrastructure are out of scope and must remain untouched.

## Rollback

To roll back a test deployment, disable or delete the `hoververse-info-test`
Worker in Cloudflare, or restore the previously reviewed branch revision and
redeploy it through Workers Builds. Do not change DNS, routes, or any
`hoververse.ai` infrastructure as part of rollback.
