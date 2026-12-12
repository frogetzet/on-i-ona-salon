# Quickstart & Validation Guide: Веб-сайт салона «Он & Она»

## Prerequisites
- Node.js 24+ (для Hallmark `sloplint.mjs` и локального статического сервера)
- `playwright-cli` (для автоматической проверки десктопа и мобильных экранов)

## Local Preview
Запуск локального HTTP-сервера из папки `on-i-ona-salon`:
```powershell
npx --yes serve . -l 4173
```
или через встроенный однострочный Node HTTP-сервер, затем открыть `http://127.0.0.1:4173/index.html` и `http://127.0.0.1:4173/privacy.html`.

## Verification Scenarios
1. **Hallmark Hero Gate**: запустить `sloplint.mjs index.html --render --stage hero` — убедиться в 0 `FAIL` и видимости заголовка, подзаголовка, телефона и фото на 1280×800 без скролла.
2. **Hallmark Full-Page Sweep**: запустить `sloplint.mjs index.html styles/site.css --genre <genre> --render` — убедиться в 0 `FAIL` и пройти свежеконтекстное ревью.
3. **Playwright Desktop & Mobile Checks (`playwright-cli`)**:
   - Открыть `http://127.0.0.1:4173/index.html` на `1440×900`, `1280×800` и `390×844` (mobile).
   - Проверить отсутствие `<form>` (запись только по телефону), наличие `tel:+78162559880` в шапке и `tel:+79539049880` в контактах.
   - Проверить загрузку всех локальных фотографий (`naturalWidth > 0`).
   - Переключить вкладки услуг и проверить подсчёт всех 10 категорий и 77 услуг.
   - Открыть и закрыть фото в `<dialog>`-лайтбоксе.
   - Проверить наличие и видимость iframe Яндекс Карт.
   - Перейти на `privacy.html` и убедиться в наличии всех разделов 152-ФЗ и плейсхолдеров реквизитов.
   - Проверить `document.documentElement.scrollWidth <= window.innerWidth` и 0 ошибок в консоли.
