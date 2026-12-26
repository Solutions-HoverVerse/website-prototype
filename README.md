# HoverVerse Website

Static marketing-site prototype for HoverVerse. The refresh preserves the
existing HTML, CSS and vanilla JavaScript architecture; there is no build step.

## Open locally

Open `index.html` in a browser. This repository change does not deploy the site
or modify hosting, production routing or third-party service configuration.

## Pages

- `index.html` — homepage: customer applications, problems, customer goals,
  demonstration links, product overview, company differentiation and next steps.
- `solutions.html` — Applications overview for Hover Health and Living Heritage,
  including directory and wayfinding demonstration placeholders.
- `hover-health.html` — Hover Health workflows, patient-facing applications,
  rehabilitation and controlled-environment material, plus two video placeholders.
- `biosafety.html` — existing biosafety and cleanroom application material.
- `living-heritage.html` — Living Heritage page and its existing URL, including
  the Engage demonstration placeholder.
- `platform.html` — SurfaceWare™, Hover OS and SurfaceWare Central, with distinct
  product/platform roles and existing technical material.
- `technology-security.html` — architecture, deployment, integration, privacy,
  security, operations and technical-evaluation topics.
- `about.html`, `why-hoververse.html` — company story and differentiation.
- `docs/leadership-reference.html.txt` — retained leadership, governance and
  advisor page content for internal reference; not a production HTML route.
- `resources.html` — research and white papers.
- `careers.html`, `privacy-policy.html`, `terms-of-service.html` — existing
  careers and legal pages.
- `hover-sr.html` — legacy page retained at its URL for owner review; excluded
  from the primary navigation and sitemap and marked `noindex`.

The content inventory and URL notes are in
[`docs/website-refresh-rev2-content-map.md`](docs/website-refresh-rev2-content-map.md).
It also explains how to add approved demonstration videos, posters and captions.

## Shared implementation

- `styles.css` — shared styles, design tokens, responsive layouts and components.
- `app.js` — existing interactions, including the hero, scroll reveals, mobile
  navigation and Divi structure overlay (`?divi=1`).
- `assets/` — logos, approved imagery, existing media and white papers.
- `HoverVerse Brand Guide.md` — existing brand and design reference.

The existing marketing pages use Microsoft Clarity. The new
`technology-security.html` page does not load an external analytics script.
No new font service, framework or dependency is introduced.
The separate `wix-assets/wix-home-embed.html` remains otherwise unchanged; its
Leadership links were removed with the public page as requested. Synchronize
other Wix embed changes only through a separately approved workflow.

## Editorial review

Technical, security, privacy, integration, clinical, regulatory, performance,
leadership, partner and company claims identified for review are listed in the
content map. Confirm current application readiness and hiring status before
launch. This prototype does not modify production or deployment configuration.
