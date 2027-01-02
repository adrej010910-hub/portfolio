# Портфолио — Андрей

> **Смотреть готовый сайт → https://adrej010910-hub.github.io/**

Личное портфолио веб-разработчика и дизайнера: сайты для бизнеса (интернет-магазин зоомагазина «Снежный Барс»), концепты интерфейсов и карточки товаров для Wildberries и Ozon.

## Где что лежит

- **Сайт (GitHub Pages):** https://adrej010910-hub.github.io/ — собранная статическая версия раздаётся из репозитория [`adrej010910-hub.github.io`](https://github.com/adrej010910-hub/adrej010910-hub.github.io) (ветка `main`).
- **Этот репозиторий (`portfolio`):** исходный код сайта на Next.js + TypeScript + Tailwind CSS.
- **Карточки для маркетплейсов:** https://adrej010910-hub.github.io/cards/index.html

## Локальный запуск

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Публикация обновлений на GitHub Pages

```bash
# Собирает статику в папку out (временно исключая серверные API-роуты)
npm run build:pages
```

После этого содержимое папки `out` загружается в репозиторий `adrej010910-hub.github.io` в ветку `main` — сайт обновится в течение 1–2 минут.
