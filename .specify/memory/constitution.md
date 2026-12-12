<!--
Sync Impact Report
- Version change: template -> 1.0.0 (initial ratification)
- Modified principles: Replaced placeholder principles with 5 concrete project principles
- Added sections: Legal & Privacy Compliance, Design & Verification Quality Gates
- Removed sections: None
- Follow-up TODOs: Replace legal entity placeholders ([ИП / ООО], [ИНН], [ОГРН/ОГРНИП], [Юридический адрес], [Email]) before production launch.
-->

# Он & Она — Салон красоты Constitution

## Core Principles

### I. Factual Truth & Zero Hallucination
Every business detail displayed on the website—salon name, address, phone numbers, working hours, service categories, prices, master names, awards, ratings, and client reviews—MUST originate verbatim from verified sources (Yandex Maps card `13605912265` and the official VK community `salonprichesok_on_i_ona`). Invented metrics, fake testimonials, fabricated discounts, or unverified legal details are strictly forbidden. Any real photography unavailable at build time MUST be represented honestly as labeled replacement slots rather than misrepresented imagery.

### II. Hallmark Craft & Anti-Slop Floor
All visual design and styling MUST adhere to the Hallmark Floor without exception: every color and font MUST flow through CSS custom properties declared at `:root`; no `transition: all` or layout-property animations; `overflow-x: clip` on `html` and `body`; `minmax(0, 1fr)` on image-bearing grids; instant `:focus-visible` states; `prefers-reduced-motion: reduce` support; content visible without JavaScript; no eyebrows, tracked-uppercase micro-labels, middle-dot meta strings, decorative status dots, purple-to-blue gradients, emoji icons, or nested cards. The palette MUST honor the owner's direction: soft tactile postcard warmth anchored by the salon's blue signboard color with soft pink accents and neat rounded photo cards.

### III. Phone-First Booking & Mobile Ergonomics
The website MUST NOT include an online booking form. Calling the salon directly via clickable `tel:` phone links (`+7 (8162) 55-98-80` and `+7 (953) 904-98-80`) MUST be effortless from the very top of the page on both desktop and mobile viewports. Layouts MUST work smoothly at 390px mobile and 1280px–1920px desktop viewports with comfortable tap targets (at least 44px), fast category navigation through the 77-item service list, and zero horizontal overflow.

### IV. Russian Legal & Privacy Compliance (152-ФЗ)
The website MUST include a legally structured Privacy Policy (Политика в отношении обработки персональных данных in compliance with Federal Law No. 152-FZ), a clear external-service/cookie disclosure covering the embedded interactive Yandex Maps widget, and explicit legal requisites placeholders (`[Указать ИП / ООО]`, `[Указать ИНН]`, `[Указать ОГРН / ОГРНИП]`, `[Указать юридический адрес]`, `[Указать e-mail]`) in both the Privacy Policy and footer so the owner can publish safely after filling in their legal details. Prices MUST include a non-public-offer notice (ст. 437 ГК РФ).

### V. Spec-Driven & Automated Visual Verification
Every feature MUST trace from specification (`spec.md`) through technical plan (`plan.md`) and task checklist (`tasks.md`) before implementation. No build is complete until both Hallmark's `sloplint.mjs --render` (plus fresh-context review) AND Playwright (`playwright-cli`) verification pass on desktop and mobile viewports with zero console errors, zero broken images, and working interactive controls.

## Legal & Privacy Standards

- Primary language of all public content, metadata, accessibility labels, and legal pages is Russian (`lang="ru"`).
- No tracking pixels, ad scripts, or silent form data collection are permitted.
- The embedded Yandex Maps widget MUST be disclosed in the Privacy Policy and accompanied by a lightweight, unobtrusive cookie/Yandex Maps notice and a direct external fallback link to Yandex Maps.
- Legal entity placeholders MUST be visually unmistakable to the site owner while remaining clean and structured.

## Design & Verification Quality Gates

- Hallmark hero stage audit (`sloplint.mjs --render --stage hero`) MUST run and pass before building sections below the hero.
- Full-page Hallmark sweep (`sloplint.mjs --render`) MUST report zero `FAIL` findings; any waived `REFLEX` finding MUST carry an explicit, valid justification in the CSS header comment.
- Fresh-context hero and finish visual reviews MUST be conducted against rendered screenshots.
- Playwright CLI verification MUST test desktop (`1440x900` / `1280x800`) and mobile (`390x844`) viewports, service category switching, gallery lightbox/viewing, privacy policy access, `tel:` links, Yandex Maps iframe presence, and image integrity.

## Governance

This Constitution supersedes ad-hoc stylistic or implementation shortcuts across the `on-i-ona-salon` repository. Amendments require updating `.specify/memory/constitution.md`, incrementing the semantic version below, and verifying compliance in `plan.md` before building.

**Version**: 1.0.0 | **Ratified**: 2026-12-12 | **Last Amended**: 2026-12-12
