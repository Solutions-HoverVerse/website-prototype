# Cloudflare Workers Deployment

## Scope and architecture

This repository is a static, multi-page HTML/CSS/JavaScript site. The Cloudflare target is **Workers with Static Assets and Workers Builds**, not Cloudflare Pages. No server-side Worker code, SPA router, or new runtime dependency is needed. The existing GitHub Pages deployment remains configured on `main` from the repository root and is not changed by this setup.

The proposed Worker name is `hoververse-prototype` and the configured Cloudflare account ID is `12ce912d730a5ca62e30fdb6b8ca0b57`. The name is subject to availability and approval. `wrangler.jsonc` enables only the `workers.dev` endpoint and Workers Builds preview URLs; it does not configure a custom domain or route.

The build is a whitelist into `dist/`: the 14 public HTML pages in the release candidate, `app.js`, `styles.css`, `site.webmanifest`, and only the approved assets required by those pages. It includes `technology-security.html` and excludes the archived leadership route. It also excludes repository documentation, scratch files, Wix embeds, package/configuration files, the media catalog, and unused uploads. Generated HTML copies omit links to the excluded leadership route, the stale investor route, and restricted PDF files; source pages remain unchanged. Cloudflare's `auto-trailing-slash` handling serves the root and redirects `.html` page URLs to their clean equivalents; unmatched requests retain the normal 404 response. This is a multi-page site, so there is no SPA fallback.

## Build and output

Requirements: Node.js 20 or newer and npm.

```sh
npm ci --include=dev
npm run build
```

The verified output directory is `dist/`. `npm run build` clears and recreates it. The generated `robots.txt` disallows crawling because this build is intended for temporary `workers.dev` testing. The existing `sitemap.xml` is not copied: its entries point to `hoververse.ai`. Before a public custom-domain launch, update the site's canonical/Open Graph URLs, sitemap, and robots policy for the approved domain, then review the generated output. `hoververse.ai` remains hosted on WordPress/Kinsta and is outside this deployment's scope.

No PDF or downloadable document is included in the staged output. The three identically hashed copies of `assets/whitepapers/hoververse-market-evolution-thesis.pdf` (including its alternate filenames) are preserved in the source but excluded pending explicit publication approval. Visual review found investor-facing market projections and material explicitly described as unpublished pending IP protection. Links to this essay are removed from generated HTML to avoid a broken download or external raw-GitHub path; restore the document and its links only after approval.

## Workers Builds and GitHub setup

After configuration review and explicit authorization to deploy:

1. In the Cloudflare dashboard, select the intended account, open **Workers & Pages**, and create a Worker connected to GitHub. Grant the Cloudflare GitHub App access only to `Solutions-HoverVerse/website-prototype`.
2. Select the repository and a deployment branch only after deciding which branch is authorized to update the temporary Worker. Do not select or enable an automatic production deployment before review.
3. Configure the repository root as the project root, `npm ci --include=dev` as the install command, `npm run build` as the build command, `npx wrangler deploy` as the deploy command, and `npx wrangler preview` as the Preview command. Including dev dependencies ensures the locked Wrangler CLI is available. Keep the Worker name synchronized with `wrangler.jsonc`.
4. Enable Workers Builds previews for pull requests/non-deployment branches. Confirm preview URLs are served only from generated `dist/` assets.
5. Enable the account's `workers.dev` subdomain if it is not already enabled. Do not add a custom domain, route, or DNS record as part of the initial test.

After the deployment branch is explicitly configured, its successful builds can update the temporary Worker at:

`https://hoververse-prototype.<account-subdomain>.workers.dev`

The exact hostname depends on the Cloudflare account's `workers.dev` subdomain and Worker-name availability. The URL above is a format example, not a deployed address.

## Recommended review and release workflow

- Develop in feature branches and submit pull requests.
- Use Workers Builds preview URLs to review the change before merge.
- Require pull-request review and passing build/link checks on the deployment branch; protect that branch from force pushes.
- Configure the deployment branch only after the Worker configuration and preview output have been reviewed. Initially, the deployment should remain on `workers.dev`; attaching `hoververse.info` requires separate explicit authorization.
- Retain Cloudflare deployment versions for rollback. Do not change the existing GitHub Pages workflow or production hosting as part of this process.

Suggested branch checks are `npm ci --include=dev`, `npm run build`, verification that links and referenced assets resolve inside `dist/`, and a check that excluded/internal files are absent. Configure GitHub branch protection and Cloudflare's GitHub integration in their respective dashboards; this repository change does not enable them.

## Smoke-testing checklist

After an authorized temporary deployment:

- Open the root page and each top-level page; confirm normal navigation and a genuine 404 for an unknown path.
- Check images, icons, video, CSS, JavaScript interactions, and the web manifest. No whitepaper is included until publication approval.
- Confirm internal assets load from the domain root and that no `/website-prototype/` base-path dependency exists in the shipped pages.
- Test desktop and mobile viewport layouts and keyboard navigation in a browser.
- Confirm `/robots.txt` disallows indexing and that internal files, Wix embeds, scratch material, and the leadership reference are not served.
- Review browser console/network errors, page titles/descriptions, social metadata, and the existing canonical URLs.

The build and local static checks can verify file inclusion and link paths, but browser-based visual, accessibility, and compatibility checks must still be completed against the preview.

## Verification and rollback

In the Cloudflare dashboard, inspect the Worker deployment/version details and the Workers Builds log for the exact commit, successful build, and published `dist/` assets. Open the root and page URLs from the smoke checklist and verify the response for an unknown path. Keep the preview URL and commit associated with the review.

To roll back, select the last known-good deployment/version in the Worker's **Deployments** view and use the dashboard's rollback action. Verify the root, representative pages, assets, and missing-file response again. A new fix can then be deployed from a reviewed commit; do not rewrite Git history to roll back.

## Future `hoververse.info` considerations

Custom-domain use is intentionally not configured. Before considering it, obtain explicit authorization, confirm control of `hoververse.info`, review the Cloudflare zone/account, and update canonical, Open Graph/Twitter, sitemap, and robots URLs for that domain. Then review the proposed hostname and routing in Cloudflare before attaching it. Do not change `hoververse.ai`: it remains on WordPress/Kinsta and is outside scope.

## Current deployment caveats

- Public page navigation and assets use relative paths, which work at a domain root; the root-relative `start_url` in `site.webmanifest` is also correct for Workers. Root-relative links in the separate Wix embeds are excluded from this build.
- The source still references Microsoft Clarity and `portal.hoververse.ai`; confirm those external dependencies are intended for previews. Raw-GitHub whitepaper links are removed from generated copies with the unapproved PDF.
- The internal Divi structure overlay was removed from the public `app.js` and `styles.css`; the separate Wix embeds, which retain development and investor-gate code, are excluded from `dist/`.
- Canonical, Open Graph, and social-sharing URLs in the source currently reference `hoververse.ai`; previews can therefore show production-domain metadata even though the `workers.dev` pages are blocked from crawling.
- `technology-security.html` is included in the release-candidate whitelist. It has canonical, Open Graph title/description/URL, and Twitter card metadata, but no `og:image` or `twitter:image`; review and add an approved share image before any public custom-domain launch.
- `sitemap.xml` is intentionally excluded from the temporary build until it has URLs for the intended host. The main-branch source has stale `investors.html` links; the staging build strips those dead links without modifying source pages.
- The archived leadership page remains a text reference under `docs/` and is not included in the deployment. New public pages and approved assets must be added explicitly to the build whitelist.
- `app.js` retains internal design-aid logic, but the public root pages do not include its required control, so it is inert in this build. The separate Wix embed contains development/investor-gate-related code and is excluded from `dist/`.
- Static build checks do not replace browser, accessibility, or HTML validation. No Cloudflare deployment, account connection, DNS change, or production-site change has been performed.
