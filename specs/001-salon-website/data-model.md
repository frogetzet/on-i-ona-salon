# Data Model: Веб-сайт салона красоты «Он & Она»

## Entities & Field Constraints

### 1. SalonProfile
Представляет ключевые проверенные сведения о салоне (филиал Большая Московская, 49 + сводка по сети).
- `SalonProfile.name`: string, required, exact `"Он & Она"`
- `SalonProfile.subtitle`: string, required, `"Салон причёсок и ногтевой сервис"`
- `SalonProfile.foundedYear`: integer, exact `2013`
- `SalonProfile.primaryPhoneDisplay`: string, required, exact `"+7 (8162) 55-98-80"`
- `SalonProfile.primaryPhoneHref`: tel URI, required, exact `"tel:+78162559880"`
- `SalonProfile.secondaryPhoneDisplay`: string, required, exact `"+7 (953) 904-98-80"`
- `SalonProfile.secondaryPhoneHref`: tel URI, required, exact `"tel:+79539049880"`
- `SalonProfile.address`: string, required, exact `"Большая Московская ул., 49, Великий Новгород"`
- `SalonProfile.district`: string, `"район Донецкий, Торговая сторона"`
- `SalonProfile.hours`: object — `weekdays: "10:00–20:00"`, `saturday: "10:00–19:00"`, `sunday: "10:00–18:00"`
- `SalonProfile.coordinates`: object — `lat: 58.537352`, `lon: 31.299704`
- `SalonProfile.yandexOrgUrl`: URL, exact `"https://yandex.ru/maps/org/on_i_ona/13605912265/"`
- `SalonProfile.vkUrl`: URL, exact `"https://vk.com/salonprichesok_on_i_ona"`
- `SalonProfile.rating`: string, exact `"4,9"`, `ratingsCount: 403`, `reviewsCount: 178`
- `SalonProfile.award`: string, exact `"Победитель премии DIKIDI Awards 2025 — Выбор клиентов"`
- `SalonProfile.otherBranches`: array of 2 objects (`Проспект Мира, 19 · 55-82-00`, `ул. Попова, 8, к. 2 · 60-40-61`)

### 2. PhotoCard
Реальная фотография салона или честный слот замены.
- `PhotoCard.id`: string, unique slug (e.g., `"facade-day"`, `"interior-wall"`)
- `PhotoCard.src`: relative path under `assets/images/`, required
- `PhotoCard.alt`: string, Russian descriptive alt text (15–140 chars), required
- `PhotoCard.caption`: string, concise Russian caption (2–8 words), required
- `PhotoCard.category`: enum (`"facade" | "interior" | "hair" | "nails"`)
- `PhotoCard.aspect`: enum (`"landscape" | "portrait" | "square"`)

### 3. ServiceCategory & ServiceItem
Каталог всех 10 категорий и 77 позиций из Яндекс Карт / Dikidi.
- `ServiceCategory.id`: string slug (`hair`, `barber`, `styling`, `perm`, `manicure`, `pedicure`, `lashes`, `brows`, `pmu`, `waxing`), exactly 10 categories
- `ServiceCategory.title`: string, Russian category title, required
- `ServiceCategory.items`: array of `ServiceItem`, total across all categories MUST equal `77`
- `ServiceItem.name`: string, verbatim service title from Yandex Maps, required
- `ServiceItem.priceRub`: integer > 0, formatted with thin space + `₽` (e.g., `1 500 ₽`), required
- `ServiceItem.description`: optional string (verbatim description for barber items)

### 4. ClientReview
Подлинный отзыв клиента с Яндекс Карт.
- `ClientReview.author`: string, verbatim author name, required
- `ClientReview.date`: string, verbatim Russian date (e.g., `"21 июля 2026"`), required
- `ClientReview.rating`: integer (`1..5`), required
- `ClientReview.text`: string, verbatim quote from Yandex Maps (may trim only with explicit ellipsis if needed, never fabricate), required
- `ClientReview.serviceTag`: string, short topic label (`Стрижка`, `Маникюр`, `Барбер`, `Брови`, `Окрашивание`, `Атмосфера`)

### 5. LegalRequisites (Placeholders)
Структурированные поля-заглушки, которые владелец заполняет перед публикацией.
- `LegalRequisites.entityName`: `"[Указать ИП / ООО и полное наименование]"`
- `LegalRequisites.inn`: `"[Указать ИНН]"`
- `LegalRequisites.ogrn`: `"[Указать ОГРН / ОГРНИП]"`
- `LegalRequisites.legalAddress`: `"[Указать юридический адрес]"`
- `LegalRequisites.email`: `"[Указать e-mail для обращений по ПДн]"`
- `LegalRequisites.siteDomain`: `"[Указать адрес сайта]"`
