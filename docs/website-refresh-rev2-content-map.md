# HoverVerse Website Refresh Rev 2 — Content Map

Inventory prepared before implementation from the current `main` baseline
(commit `f6ad328`). Existing HTML pages, styles, assets, design tokens and
navigation are the source of truth; this project reorganizes them rather than
rebuilding the site.

## Classification key

- **RETAIN** — preserve substantially unchanged.
- **PROMOTE** — move into a more prominent position.
- **RELOCATE** — make available on a more appropriate page.
- **CONSOLIDATE** — combine overlapping explanations.
- **EDITORIAL REVIEW** — preserve pending validation; do not present uncertain
  or unsupported statements as established fact.

## Current-page inventory and mapping

| Existing page / content | Classification | Rev 2 destination and treatment |
|---|---|---|
| `index.html` hero, including “Architecture becomes the interface.” and the interactive visual | **RETAIN** | Keep the hero design and headline. Preserve brand, type, color, animation and responsive behavior. |
| Homepage Physical AI framing and built-environment focus | **RETAIN**, **PROMOTE** | Keep the existing Physical AI positioning and introduce it as the value context after the hero. Do not add product or application areas not supported by the current site. |
| Homepage shared-surface problem statements | **PROMOTE**, **CONSOLIDATE** | Lead the body with what HoverVerse makes possible, then consolidate the overlapping problem statements into a customer-focused section. |
| Homepage benefits, trust material, Aim/Hold/Commit interaction explanation, platform summary, comparison and market-evolution story | **RETAIN**, **RELOCATE**, **CONSOLIDATE** | Keep useful substance; sequence benefits before product overview, move detailed interaction/technical explanations to the platform and Technology & Security material, and avoid repeating the same claims. |
| Existing homepage Living Heritage / Hover Health solution references | **PROMOTE** | Present the two primary solution families and customer outcomes. Directory and wayfinding examples belong under Applications, not as solution families. |
| Existing homepage Retail and Civic & Transit references | **EDITORIAL REVIEW** | Do not carry into the new homepage/navigation. Keep source material available for owner review rather than silently deleting it. |
| `solutions.html` vertical cards, including Hover Health, rehabilitation, biosafety, Living Heritage, Hover SR and the integration matrix | **RELOCATE**, **CONSOLIDATE**, **EDITORIAL REVIEW** | Recast as Applications around Hover Health and Living Heritage. Place burn recovery/rehabilitation and biosafety within Hover Health; directories and wayfinding are application examples. Preserve useful mapping detail in the technical/application material. Do not promote Hover SR. |
| `hover-health.html` clinical workflows, patient-facing applications, burn recovery/rehab, workstations, nursing stations and controlled environments | **RETAIN**, **PROMOTE**, **EDITORIAL REVIEW** | Retain as the Hover Health application page. Clarify that examples may be proposed rather than demonstrated. Review clinical, infection-control, regulatory, performance, integration and deployment claims before publication. |
| `biosafety.html` controlled-environment workflows, stakeholder content, deployment and compliance details | **RELOCATE**, **EDITORIAL REVIEW** | Keep the existing page and URL functional. Place it under Hover Health / Applications and preserve its useful details. Flag FDA, ISO, validation, containment, hardware and security assertions for Engineering/regulatory review. |
| `living-heritage.html` Engage/Guide/Extend, museum and gallery use cases, stakeholder needs and deployment material | **RETAIN**, **PROMOTE**, **EDITORIAL REVIEW** | Preserve the page and its current URL, including existing QR-code destinations. Keep as a primary Living Heritage application page; flag partner, integration, “zero” outcome and deployment statements that need substantiation. |
| `platform.html` SurfaceWare™, Hover OS, SurfaceWare Central, architecture, development pipeline, deployment, fleet operations and portal details | **RETAIN**, **CONSOLIDATE**, **EDITORIAL REVIEW** | Keep this URL and the `#surfaceware`, `#hoveros` and `#portal` anchors. Reorganize the customer-facing SurfaceWare product presentation separately from the Hover OS platform explanation; retain technical detail in Technology & Security or expandable/deeper material. |
| `why-hoververse.html` differentiation, interaction model, comparison and market framing | **RETAIN**, **RELOCATE**, **EDITORIAL REVIEW** | Reuse under About HoverVerse / Why HoverVerse. Review quantitative comparisons, exclusivity, market-size, patent and category claims before publication. |
| `about.html` company story, mission, values, partner network and served environments | **RETAIN**, **RELOCATE**, **EDITORIAL REVIEW** | Use as the About HoverVerse page; retain verified company material and avoid unsupported promotional claims. |
| `leadership.html` leadership, governance and advisors | **ARCHIVE**, **REMOVE FROM PRODUCTION** | Keep the existing page content in `docs/leadership-reference.html.txt` for future reference. Remove the public HTML route, navigation/footer links and sitemap entry. Reassess roles, affiliations, credentials, biographies and permission before any future publication. |
| `resources.html` white papers and research | **RETAIN**, **RELOCATE**, **EDITORIAL REVIEW** | Keep a Resources route if retained in navigation. Preserve existing PDFs and links; review claims in linked research before featuring them in marketing copy. |
| `careers.html` hiring content and illustrative role list | **RETAIN**, **EDITORIAL REVIEW** | Keep its URL and existing content. Confirm any openings are real and current before describing them as active roles. |
| `privacy-policy.html`, `terms-of-service.html` | **RETAIN**, **EDITORIAL REVIEW** | Preserve legal URLs and footer links. Legal counsel should confirm accuracy, jurisdictional statements, data handling and company details. |
| `hover-sr.html` and references to Hover SR / retail | **EDITORIAL REVIEW** | The refresh must not reintroduce Hover SR or retail. The legacy page is excluded from the new primary navigation and sitemap and marked `noindex`; its existing URL/content remains directly accessible pending an owner decision. No redirect is proposed in this change. |
| `app.js`, `styles.css`, image/video assets, logos and current HTML/CSS/JavaScript architecture | **RETAIN** | Reuse the static-site structure, shared styles, scripts, existing approved images and responsive components. Add no framework, font service or unnecessary dependency. |
| `wix-assets/wix-home-embed.html` | **EDITORIAL REVIEW** | This separate Wix embed still contains older navigation and application content. It was not changed or published as part of the static prototype refresh; confirm separately whether it should be synchronized through an approved workflow. |
| Existing contact CTAs and `mailto:solutions@hoververse.ai` links | **RETAIN**, **EDITORIAL REVIEW** | Reuse only existing approved contact paths. Do not introduce a form service or new address. Provide distinct intent links for a demo, SurfaceWare, a solution and Hover OS development. |

## Revised information architecture

| Rev 2 destination | Existing source material |
|---|---|
| Home | `index.html` hero, Physical AI context, problems, benefits, trust, platform summary, comparison and CTA. Reorder into customer value, problems, outcomes, demonstrations, SurfaceWare/Hover OS, credibility and next steps. |
| Applications | `solutions.html`, `hover-health.html`, `biosafety.html`, `living-heritage.html`. Hover Health and Living Heritage are the two solution families; building directories and wayfinding remain examples. |
| SurfaceWare™ | SurfaceWare sections and capabilities from `platform.html`; product-oriented value and customer outcomes from existing solutions. Preserve technical detail and existing `#surfaceware` URL anchor. |
| Hover OS | Runtime, application rendering and platform relationships from `platform.html`; preserve `#hoveros`. Add partner/developer invitation without promising an unsupported SDK, API or commercial arrangement. |
| Technology & Security | Architecture, pipeline, deployment, integration, privacy, security, operations and evaluation details from `platform.html`, `biosafety.html` and `hover-health.html`. Retain useful material while keeping confidential implementation details unpublished. |
| About HoverVerse | `about.html` and `why-hoververse.html`. Leadership page content is retained as a non-page reference in `docs/leadership-reference.html.txt`. |
| Contact / next step | Existing `#demo` sections and approved existing `mailto:` links. No unapproved form integration or invented contact information. |
| Resources (if kept in main navigation) | `resources.html` and its existing publications. |

## Demonstration-card placements

Create five reusable, accessible 16:9 video placeholders using neutral or
already-approved poster imagery. Cards must not pretend to play; each is labeled
“Video coming soon” and supports later addition of an approved MP4, poster and
captions. The homepage links to the relevant demonstration destinations.

| Card | Destination |
|---|---|
| Living Heritage Engage | Living Heritage |
| Interactive Building Directory | Applications |
| Touchless Wayfinding | Applications |
| Hover Health in Action | Hover Health |
| Touchless Hospital Café Menu | Hover Health |

### Adding approved videos later

Replace only the card's `.demo-media` placeholder with a `<video controls
preload="none" poster="assets/demos/posters/<approved-poster>.jpg">` element,
include an MP4 `<source>` and a WebVTT `<track kind="captions">`, and keep the
existing `.demo-media` wrapper/class so the 16:9 responsive treatment remains.
Do not add `autoplay`; keep the card title and description available as text.
Use approved media only and verify caption language and accessibility before
publishing.

## URLs, external links and proposed redirects

- Preserve existing page URLs, especially `/living-heritage.html`, and preserve
  the existing `platform.html#surfaceware`, `platform.html#hoveros`,
  `platform.html#portal`, `hover-health.html#rehab` and
  `resources.html#whitepapers` destinations.
- Keep the prior homepage `#solutions`, `#paradigm`, `#problems`, `#benefits`,
  `#compare` and `#demo` anchors resolvable as content is reordered.
- No existing URL retirement or redirect is proposed for this revision.
- Any future retirement of `hover-sr.html` or another legacy URL requires an
  explicit owner decision and a separately documented redirect plan.
- Keep approved external links (including the existing client portal,
  leadership profiles and publication assets) unchanged unless separately
  reviewed. Do not alter production-domain routing or hosting.

## Editorial review register

Before launch, confirm the following with the appropriate owners. Until then,
preserve the underlying information where practical but do not elevate it into
unqualified marketing claims:

1. **Engineering — security/privacy:** zero-cloud or offline operation,
   volatile-RAM-only processing, no video persistence/transmission, anonymous
   telemetry, zero-trust controls, cryptographic enrollment, licensing,
   revocation and security properties of SurfaceWare Central.
2. **Engineering — architecture/performance:** deterministic/non-neural
   characterization, sensor frame rates, latency figures, accuracy, glare/dust/
   movement resilience, calibration, hardware independence, supported hardware
   and network-outage behavior.
3. **Engineering/Product — integration and development:** EHR/LIMS/Mappedin
   integrations, APIs/SDKs, standard web content behavior, application
   development workflow, supported interfaces and partner opportunities.
4. **Regulatory/Clinical/Legal:** FDA 21 CFR Part 11, ISO/IEC 17025, HIPAA or
   other compliance implications; infection-control/HAI and patient-safety
   outcomes; suitability for cleanrooms, biosafety labs or clinical care.
5. **Product/Commercial:** current SurfaceWare and Hover OS capabilities versus
   roadmap concepts; SurfaceWare Central availability; hardware, deployment,
   support and purchasing arrangements. Do not invent pricing or availability.
6. **Marketing/Leadership:** customer/advisor endorsements, partner names,
   customer outcomes, market-size/category claims, patents, leadership
   biographies, active hiring, statistics and company/legal-entity details.
7. **Content owner:** decide whether legacy Hover SR content should remain
   available at its current URL, be marked as archived, or eventually be
   redirected. This revision does not decide or implement a retirement.
