---

description: "Actionable, dependency-ordered task list for Он & Она salon website"
---

# Tasks: Веб-сайт салона красоты «Он & Она» (Великий Новгород)

**Input**: Design documents from `/specs/001-salon-website/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/site-routes-and-ui.md`, `quickstart.md`

**Organization**: Tasks are grouped by setup, Hallmark foundation, user stories (US1–US5), and final verification/polish.

## Phase 1: Setup (Project & Media Assets)

**Purpose**: Create directory structure, ignore rules, and acquire verified local salon photographs.

- [X] T001 Create project folders (`styles/`, `js/`, `assets/images/`, `assets/fonts/`) and `.gitignore` in `on-i-ona-salon/`
- [X] T002 Download verified Yandex Maps high-resolution photographs (facade day/evening, interior mural wall, reception, manicure area, haircuts, manicure works) into `assets/images/` per `data-model.md` (`PhotoCard.src`, `PhotoCard.category`) and verify non-empty valid image files

---

## Phase 2: Foundational (Hallmark Design System & Tokens)

**Purpose**: Run Hallmark direction, draw, and scaffold CSS tokens/base before writing any UI sections.

- [X] T003 Complete Hallmark pre-flight cache in `.hallmark/preflight.json`, run `theme.mjs deal` and `theme.mjs draw`, and load required Hallmark reference files
- [X] T004 Scaffold `styles/tokens.css` and `styles/base.css` via `theme.mjs scaffold`, self-host Cyrillic WOFF2 fonts in `assets/fonts/` + `styles/fonts.css`, and tune `:root` design tokens in `styles/tokens.css` to harmonize the signboard sky/cerulean blue (`#2B6994` / soft sky paper), soft pink accent, warm postcard surface, and Cyrillic display/body font pair per `.hallmark/brand-spec.md`

**Checkpoint**: Local photos verified and Hallmark token/base foundation ready.

---

## Phase 3: User Story 1 - Первое впечатление и мгновенный звонок (Priority: P1) 🎯 MVP

**Goal**: Deliver the header and hero screen with immediate visual presence of the salon, real photography, and prominent click-to-call phone link without any booking form.

**Independent Test**: Run `sloplint.mjs index.html --stage hero` and fresh-context hero review; verify headline, one sentence, primary `tel:+78162559880` action, and real photo fit above the fold at 1280×800 and 390×844 with zero booking forms.

- [X] T005 [US1] Build semantic `<header>` navigation (wordmark `Он & Она`, anchor links, prominent `tel:+78162559880` button, mobile menu toggle) and hero section in `index.html` using `data-model.md` (`SalonProfile.name`, `SalonProfile.subtitle`, `SalonProfile.primaryPhoneDisplay`, `SalonProfile.primaryPhoneHref`, `SalonProfile.address`, `SalonProfile.rating`, `SalonProfile.award`)
- [X] T006 [US1] Author Hallmark-stamped stylesheet header, header navigation, and hero postcard layout styles in `styles/site.css`
- [X] T007 [US1] Run Hallmark hero stage gate (`sloplint.mjs index.html styles/site.css --stage hero`) and fresh-context hero visual review, resolving all 5 findings before proceeding

**Checkpoint**: Hero ships cleanly and passes Hallmark hero review.

---

## Phase 4: User Story 2 - Визуальное знакомство с пространством и работами (Priority: P1)

**Goal**: Present an inviting, tactile postcard visual showcase of the facade, blue signboard, bright interior with the signature «Он & Она» mural, and real hair & nail results, with accessible full-size photo viewing.

**Independent Test**: Verify all local photos render cleanly (`naturalWidth > 0`) in rounded postcard frames with Russian captions and open/close smoothly inside a native `<dialog>` lightbox.

- [X] T008 [US2] Build `#space` atmosphere Rail showcase and `#gallery` real-work postcard gallery sections plus native `<dialog>` lightbox markup in `index.html` citing `data-model.md` (`PhotoCard.id`, `PhotoCard.src`, `PhotoCard.alt`, `PhotoCard.caption`, `PhotoCard.aspect`)
- [X] T009 [US2] Style rounded tactile postcard photo frames, horizontal Rail, responsive mobile grid, and `<dialog>` lightbox in `styles/site.css`
- [X] T010 [P] [US2] Implement progressive-enhancement lightbox open/close (click, backdrop, Escape), rail scroll controls, and mobile nav toggle in `js/main.js`

**Checkpoint**: Visual gallery and lightbox work smoothly on desktop and mobile.

---

## Phase 5: User Story 3 - Полный и удобный каталог услуг и цен (Priority: P2)

**Goal**: Provide all 10 service categories and all 78 real prices verbatim from Yandex Maps with effortless one-tap switching on mobile and full no-JS readability.

**Independent Test**: Confirm all 10 tabs switch panels via click and keyboard arrows, all 78 services and prices match `data-model.md` verbatim, and all 10 panels remain visible when JS is disabled.

- [X] T011 [US3] Markup `#services` section with WAI-ARIA tablist (10 categories) and all 78 verbatim services, prices, barber descriptions, and non-public-offer note (ст. 437 ГК РФ) in `index.html` per `data-model.md` (`ServiceCategory.id`, `ServiceCategory.title`, `ServiceCategory.items`, `ServiceItem.name`, `ServiceItem.priceRub`, `ServiceItem.description`)
- [X] T012 [US3] Style wrapping desktop / responsive mobile category tabs, Squeeze warm-cream menu sheet with 2-column desktop layout, tabular prices, and no-JS fallback in `styles/site.css`
- [X] T013 [P] [US3] Implement WAI-ARIA tab switching (`js` progressive mode + Left/Right/Home/End keyboard support) in `js/main.js`

**Checkpoint**: Complete 78-service catalog works seamlessly with and without JS.

---

## Phase 6: User Story 4 - Реальные отзывы клиентов с Яндекс Карт (Priority: P2)

**Goal**: Present authentic Yandex Maps reviews (`4,9`, 403 ratings, 178 reviews, DIKIDI Awards 2025) on a full-bleed deep signboard-blue Squeeze band with monumental `4,9` figure, postal-letter cards, and direct link to all Yandex Maps reviews.

**Independent Test**: Confirm real client quotes, authors, dates, and ratings render accurately with balanced visual composition and working outbound link to Yandex Maps.

- [X] T014 [US4] Build `#reviews` section featuring rating summary (`4,9`, 403 оценки, 178 отзывов, DIKIDI Awards 2025), 4 concise real Yandex Maps review postcards, and direct Yandex Maps reviews link in `index.html` per `data-model.md` (`SalonProfile.rating`, `SalonProfile.yandexOrgUrl`, `ClientReview.author`, `ClientReview.date`, `ClientReview.rating`, `ClientReview.text`, `ClientReview.serviceTag`)
- [X] T015 [US4] Style deep signboard-blue Squeeze band, monumental `4,9` figure, sunken-navy tonal review letter cards with subtle rose-pink postmark accents, and responsive layout in `styles/site.css`

**Checkpoint**: Authentic reviews section renders cleanly across breakpoints.

---

## Phase 7: User Story 5 - Интерактивная карта, маршрут и юридическая чистота (Priority: P2)

**Goal**: Embed the clean interactive Yandex Maps pin widget, display full contact/hours/branch details, add the cookie/map notice, and deliver a legally complete 152-FZ Privacy Policy page with explicit owner requisites placeholders.

**Independent Test**: Verify Yandex Maps iframe renders the salon location, both `tel:` numbers and VK/Yandex links work, cookie notice dismisses persistently, and `privacy.html` loads cleanly with sticky TOC, all 152-FZ clauses, and placeholders.

- [X] T016 [US5] Build `#contacts` section (interactive Yandex Maps pin iframe widget, both `tel:` numbers, hours, ramp/bus-stop landmarks, VK link, other 2 network branches), `<footer>` statement close with legal requisites placeholders & `privacy.html` link, and dismissible cookie/map notice in `index.html` per `data-model.md` (`SalonProfile.secondaryPhoneDisplay`, `SalonProfile.secondaryPhoneHref`, `SalonProfile.hours`, `SalonProfile.coordinates`, `SalonProfile.vkUrl`, `SalonProfile.otherBranches`, `LegalRequisites.*`)
- [X] T017 [P] [US5] Create standalone Russian 152-FZ Privacy Policy page `privacy.html` with sticky section TOC, general provisions, absence of booking forms, technical data & Yandex Maps widget cookies, localization (ч. 5 ст. 18 152-ФЗ), user rights, non-public-offer clause, and clearly highlighted placeholders per `data-model.md` (`LegalRequisites.*`)
- [X] T018 [US5] Style `#contacts` map postcard frame, footer statement, cookie banner, and `privacy.html` 2-column editorial legal layout in `styles/site.css`
- [X] T019 [P] [US5] Implement cookie notice dismiss with `localStorage` (`oniona_cookie_ack`) in `js/main.js`

**Checkpoint**: Map widget, contacts, footer, cookie notice, and `privacy.html` are complete.

---

## Phase 8: Polish, Hallmark Sweep & Playwright Verification

**Purpose**: Run full Hallmark compliance sweep, fresh-context finish review, Hallmark log entry, and Playwright desktop/mobile E2E verification.

- [X] T020 Run Hallmark full-page `sloplint.mjs index.html styles/site.css --genre playful` (`0 FAIL, 0 REFLEX, 0 WARN`), conduct fresh-context finish review, apply all 8 fixes, and pass scoring round (`6 resolved, 2 partial, 0 unresolved, gap: none`)
- [X] T021 Record build entry in `.hallmark/log.json` via `theme.mjs log`
- [X] T022 Serve `on-i-ona-salon` locally and run comprehensive `playwright-cli` verification on `320px`, `375px`, `390px`, `1280px`, `1440px`, and `1920px` for both `index.html` and `privacy.html` (14/14 images loaded, `tel:` links, 0 forms, 10 service tabs / 78 items, lightbox, mobile nav, Yandex Maps pin iframe, cookie banner, 0 own console errors, 0px horizontal overflow, 0 clipped prices)
- [X] T023 Mark all completed tasks `[X]` in `specs/001-salon-website/tasks.md` and confirm final clean state
