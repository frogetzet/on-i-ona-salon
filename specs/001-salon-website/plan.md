# Implementation Plan: Веб-сайт салона красоты «Он & Она» (Великий Новгород)

**Branch**: `001-salon-website` | **Date**: 2026-12-12 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/001-salon-website/spec.md`

## Summary

Создаём быстрый, тактильный, визуально насыщенный статический веб-сайт для салона красоты «Он & Она» (Большая Московская ул., 49, Великий Новгород) на базе проверенных данных Яндекс Карт (`13605912265`) и ВКонтакте (`salonprichesok_on_i_ona`). Архитектура — семантический HTML5 + токенная CSS-система Hallmark (`tokens.css`, `base.css`, `site.css`) + прогрессивный vanilla JavaScript (`js/main.js`) без сторонних фреймворков и форм сбора персональных данных. Включает реальные локально сохранённые фотографии в скруглённых открыточных рамках, полный каталог всех 10 категорий (77 услуг и цен), творчески оформленный раздел реальных отзывов с Яндекс Карт, встроенный интерактивный виджет Яндекс Карт и отдельную страницу Политики конфиденциальности (`privacy.html`) по 152-ФЗ РФ с плейсхолдерами под реквизиты.

## Technical Context

**Language/Version**: HTML5, CSS3 (Custom Properties, Grid, Flexbox, `clamp()`), ES2022 Vanilla JavaScript (progressive enhancement)
**Primary Dependencies**: Нулевые runtime-зависимости; веб-шрифты Google Fonts с поддержкой кириллицы (подбираются через Hallmark); встроенный iframe-виджет Яндекс Карт (`yandex.ru/map-widget/v1/...`)
**Storage**: Статические файлы проекта (`assets/images/*.jpg`), локальное `localStorage` исключительно для запоминания закрытия cookie-уведомления (без отправки данных на сервер)
**Testing**: Hallmark `sloplint.mjs --render` (stage `hero` и full-page), свежий контекст визуального ревью (`hero` и `finish`), `playwright-cli` (desktop `1440x900`, `1280x800` и mobile `390x844`: проверки DOM, `tel:`, переключения 10 категорий услуг, лайтбокса, iframe Яндекс Карт, `privacy.html`, `naturalWidth > 0`, нулевого overflow и отсутствия ошибок консоли)
**Target Platform**: Современные мобильные и десктопные браузеры (iOS Safari, Android Chrome, Desktop Chrome/Firefox/Edge), ширина экрана от 320px до 1920px+
**Project Type**: Статический многостраничный веб-сайт (`index.html` + `privacy.html`)
**Performance Goals**: Первый экран видим мгновенно; все фото сжаты/локальны и имеют `width`/`height` и `loading="lazy"` ниже первого экрана; нулевые внешние JS-библиотеки
**Constraints**: Полное соблюдение Hallmark Floor (0 `FAIL`), без форм записи, соответствие 152-ФЗ РФ и ст. 437 ГК РФ, 100% контента доступно без JS, `overflow-x: clip`, `prefers-reduced-motion: reduce`
**Scale/Scope**: 2 HTML-страницы (`index.html`, `privacy.html`), 3 CSS-файла, 1 JS-файл, ~14–16 локальных реальных фотографий, 10 категорий услуг (77 позиций), 8–10 реальных отзывов

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **I. Factual Truth & Zero Hallucination**: PASS — все услуги (77 позиций), цены, телефоны (`+7 (8162) 55-98-80`, `+7 (953) 904-98-80`), адрес, график, рейтинг `4,9` (403 оценки, 178 отзывов), награда DIKIDI Awards 2025, отзывы и фото взяты строго из Яндекс Карт и ВК.
- **II. Hallmark Craft & Anti-Slop Floor**: PASS — дизайн проходит полный цикл Hallmark: pre-flight, `brand-spec.md`, `theme.mjs deal` + `draw`, scaffold `tokens.css` & `base.css`, hero-first + `sloplint --render --stage hero`, full-page sweep + fresh-context reviews. Палитра адаптирована под голубую вывеску + нежно-розовый акцент и мягкую открыточную эстетику по прямому указанию владельца.
- **III. Phone-First Booking & Mobile Ergonomics**: PASS — нет форм записи; кликабельный `tel:+78162559880` в шапке и hero, оба номера в контактах, тач-таргеты `>= 44px`, удобная навигация и переключение категорий на 390px.
- **IV. Russian Legal & Privacy Compliance (152-ФЗ)**: PASS — отдельная `privacy.html` с разделами по 152-ФЗ, раскрытием cookies виджета Яндекс Карт, оговоркой ст. 437 ГК РФ и явными полями-плейсхолдерами реквизитов (`[Указать ИП / ООО]`, `[Указать ИНН]` и др.).
- **V. Spec-Driven & Automated Visual Verification**: PASS — последовательное прохождение SpecKit → Hallmark → `playwright-cli`.

## Project Structure

### Documentation (this feature)

```text
specs/001-salon-website/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── checklists/
│   └── requirements.md
├── contracts/
│   └── site-routes-and-ui.md
└── tasks.md
```

### Source Code (repository root)

```text
on-i-ona-salon/
├── index.html                   # Главная страница салона «Он & Она»
├── privacy.html                 # Политика конфиденциальности (152-ФЗ РФ + плейсхолдеры реквизитов)
├── styles/
│   ├── tokens.css               # Hallmark scaffold tokens (голубой + розовый + тёплая бумага + кирилличная типографика)
│   ├── base.css                 # Hallmark scaffold base (Floor defaults, focus-visible, reduced-motion, overflow-x: clip)
│   └── site.css                 # Композиции секций, открыточные фотокарточки, прайс, отзывы, карта, мобильный адаптив
├── js/
│   └── main.js                  # Прогрессивное улучшение: табы 10 категорий, лайтбокс фото, мобильное меню, cookie-баннер
├── assets/
│   └── images/                  # Локально сохранённые реальные фото с Яндекс Карт (фасад, интерьер, стрижки, маникюр)
└── .hallmark/
    ├── brand-spec.md            # Фактическая спецификация бренда (вывеска + ВК)
    ├── preflight.json           # Кэш Hallmark Pre-flight
    └── log.json                 # Журнал сборок Hallmark
```

**Structure Decision**: Выбран чистый статический фронтенд в корне `on-i-ona-salon/` без сборщиков и рантайм-зависимостей — это гарантирует полную работоспособность без JS, минимальную задержку загрузки на мобильном интернете, нативную совместимость со скриптами Hallmark и мгновенную проверку в Playwright.

## Complexity Tracking

Нарушений Конституции нет; таблица исключений не требуется.
