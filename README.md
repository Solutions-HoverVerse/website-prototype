# HoverVerse Website

Marketing + investor site for HoverVerse (Hover Touch Technologies Inc. dba HoverVerse AI).
The source pages are static; `npm run build:static` prepares a test-only Workers Static
Assets build in `dist/`.

## Open it
Open `index.html` in a browser. For the Cloudflare test deployment, build and use
only `dist/`; do not deploy the repository root.

## Pages
- `index.html` ................. Homepage (outcomes-first: hero → Aim/Hold/Commit →
                                 Missing Half → Solutions → Benefits → Platform).
- `solutions.html` ............. Solutions overview + verticals (Living Heritage,
                                 Hover SR retail, Biosafety & cleanrooms, rehab)
                                 with the vertical-integration mapping matrix.
- `hover-health.html` .......... Dedicated Hover Health page (touchless clinical
                                 workflow infrastructure; healthcare beachhead).
- `investors.html` ............ Public investor teaser.
- `investors-confidential.html`  Password-gated confidential materials
                                 (AES-encrypted; payload in the .js below).
- `investors-confidential-payload.js` — encrypted confidential content blob.
- `why-hoververse.html` ....... Physical AI differentiation + heads-up comparison.
- `about.html` ................ Company narrative, who we serve, values, partners.
- `leadership.html` ........... Exec team, board of directors, strategic advisory board.
- `careers.html` .............. Hiring page (role list is ILLUSTRATIVE — replace
                                 with live openings before launch).

## Shared
- `styles.css` ................ All styles + design tokens (`:root` variables).
- `app.js` ................... Interactions: hero video, scroll reveals, mobile
                               nav, Divi structure overlay (enable with `?divi=1`).
- `tweaks-app.jsx` / `tweaks-panel.jsx` — homepage Tweaks panel.
- `assets/` .................. Logos, wordmarks, glyphs, hero video.
- `HoverVerse Brand Guide.md` . Colors, type, logo usage, vocabulary + messaging.

## Notes
- Analytics: Microsoft Clarity is embedded in each page `<head>`.
- Confidential investor page password: managed via encryption — ask the
  maintainer to rotate (requires re-encrypting the payload).
- Trademarks: SurfaceWare™ (U.S. registration pending), Hover OS, Living
  Heritage™, Hover SR™, Hover Health™ — Hover Touch Technologies Inc. dba HoverVerse AI.
- Placeholders remain for photography (`.ph-photo` / `.sol-visual` blocks) —
  drop real images into `assets/` and swap them in.
- To rebuild in Divi: follow the on-screen Section/Row/Module labels.
- The test build is noindex, excludes the unavailable investor page, and withholds the
  market-evolution thesis PDF pending public-distribution approval.
- See [docs/cloudflare-workers.md](docs/cloudflare-workers.md) for guarded Workers Builds
  setup and rollback instructions. Do not configure production-domain routes.
