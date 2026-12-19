# WEBNICSS — сайт студии (webnicss.ru)

Статический сайт без сборщика: HTML-файлы готовы к загрузке на хостинг как есть.
`data.js` — единый источник правды (меню, услуги, цены, тексты страниц-статей, FAQ);
его читают `main.js` (интерактив) и `tools/build.py` (если есть в вашем бэкапе —
генерирует статический HTML, JSON-LD, sitemap и llms.txt).

## Обновление 2026-12-19

1. **Цены снижены вдвое** во всех файлах: `data.js` (поля `p` и тексты), HTML-страницы,
   JSON-LD, `llms.txt`. Диапазон: **от 4 500 ₽ до 110 000 ₽** (Web3 — по запросу).
2. **Страницы-статьи усилены**: на 10 лендингов добавлен уникальный guide-раздел
   (H2 + 3–4 абзаца экспертного текста) и по 2 новых вопроса в FAQ (итого 8 на странице).
3. **SEO/GEO**: JSON-LD дополнен схемой `HowTo` (4 шага работы), `FAQPage` расширен,
   `dateModified` обновлён на 2026-12-19, `sitemap.xml` обновлён, `llms.txt` дополнен
   описаниями страниц, к `data.js` добавлен cache-busting `?v=20261219`.
4. `styles.css`: добавлен стиль ссылок внутри текстов лендингов (`.landing-copy a`).

## Структура

- `index.html`, `service.html`, `prices.html`, `projects.html` — основные страницы
- `miniapp.html`, `telegram-bot.html`, `ai.html`, `automation.html`, `3d.html`,
  `landing.html`, `site-catering.html`, `site-auto.html`, `site-master.html`,
  `moscow.html` — страницы-статьи (лендинги), данные в `data.js → landings`
- `privacy.html`, `consent.html`, `terms.html`, `security.html`, `cookies.html`, `404.html`
- `data.js`, `main.js`, `core3d.js`, `bootstrap.js`, `cookie-notice.js`,
  `gsap.min.js`, `ScrollTrigger.min.js`, `lenis.min.js`, `watch3d.bundle.js`
- `styles.css`, `fonts.css`, шрифты `*.woff2`, изображения `team-*`, `og-cover.png`
- `robots.txt`, `sitemap.xml`, `llms.txt`

## Как править цены

1. В `data.js`: числовые поля `"p"` и текстовые упоминания («от N ₽»).
2. Те же значения в HTML: таблицы `prices.html`, карточки `service.html`, FAQ,
   JSON-LD, `llms.txt`, тексты лендингов (иначе страницы разойдутся с `data.js`).
3. Если в бэкапе есть `tools/build.py` — достаточно правок в `data.js` и запуска
   `python3 tools/build.py` (пересоберёт HTML, sitemap, llms.txt). После сборки
   проверьте, что guide-разделы и расширенный FAQ сохранились (шаблон старой сборки
   их не знает — содержимое хранится в `data.js → landings[].guide` и `landings[].faq`).

## Проверка после правок

- `node --check data.js && node --check main.js`
- Уникальность `<title>` и `description`, один `<h1>` на страницу
- JSON-LD — валидный JSON (Organization, WebSite, WebPage, FAQPage, BreadcrumbList, HowTo)
- Внутренние ссылки ведут на существующие файлы
- Контроль цен: поиском убедиться, что старых значений не осталось
