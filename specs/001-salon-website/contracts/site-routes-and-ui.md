# UI & Route Contracts: Веб-сайт салона «Он & Она»

## Routes
1. **`index.html`** — Главная страница салона красоты «Он & Она» (Большая Московская ул., 49).
   - Landmark structure: `<header>`, `<main>`, `<footer>`, skip-to-content link.
   - Anchor navigation targets: `#space` (Пространство и фото), `#services` (Услуги и цены), `#reviews` (Отзывы), `#contacts` (Как добраться).
2. **`privacy.html`** — Политика в отношении обработки персональных данных (152-ФЗ РФ).
   - Back link to `index.html`, structured numbered legal clauses (1–9), highlighted placeholder fields for owner requisites, Yandex Maps widget & cookie disclosure, non-public-offer notice.

## Interactive Component Contracts

### 1. Header Phone & Mobile Navigation
- Header MUST expose `a[href="tel:+78162559880"]` immediately visible on desktop and mobile without opening any drawer.
- Mobile menu toggle button (`aria-expanded`, `aria-controls`) opens/closes section links cleanly at `< 860px` and closes on link click or `Escape`.

### 2. Service Category Switcher (`#services`)
- Uses WAI-ARIA `role="tablist"`, `role="tab"`, `aria-selected`, `aria-controls`, and `role="tabpanel"`.
- Supports clicking any of the 10 category tabs + keyboard Left/Right/Home/End navigation.
- Without JS (`html:not(.js-ready)`), all 10 panels remain visible in flow; with JS (`html.js-ready`), active panel is shown cleanly while preserving instant access to all 77 services.

### 3. Gallery Photo Lightbox (`#space`, `#gallery`)
- Triggered by `<button>` wrapping each gallery photo card (`data-lightbox-src`, `data-lightbox-caption`).
- Uses native `<dialog>` element (accessible focus trap, `Escape` key closing, backdrop click closing, explicit close button `>= 44x44px`).

### 4. Contacts & External Yandex Maps Link (`#contacts`)
- Zero embedded `<iframe>` widgets, zero cookies, zero browser storage writes (`localStorage`/`sessionStorage`), and zero third-party network requests on page load.
- Displays verified entrance & ramp photograph (`assets/images/facade-entrance.jpg`) clickable in lightbox, paired with plain outbound link `https://yandex.ru/maps/org/on_i_ona/13605912265/` (`target="_blank" rel="noopener noreferrer"`).
