# krunpy

Русскоязычное портфолио на Next.js, React и TypeScript. Статическая сборка включает главную страницу и маршруты `/projects/moodila/`, `/projects/scaninn/`, `/projects/f1-notify-bot/`.

## Запуск

Для разработки нужны Node.js и npm. Сборка проверена на Node.js 24.

```sh
npm ci
npm run dev
```

Локальный адрес по умолчанию — [localhost:3000](http://localhost:3000). Для просмотра готовой сборки выполните `npm run build`, затем `npm start`.

## Проверки

```sh
npm run lint
npm run typecheck
npm run build
npm test
```

Playwright запускает установленный Google Chrome и временно раздаёт содержимое `out/` на порту 3427. Проверки охватывают переходы между страницами, ссылки, загрузку изображений, галереи, мобильное меню и адаптивность.

## Содержимое

Контакты, тексты, технологии, ссылки и порядок изображений находятся в [src/projects.ts](src/projects.ts). Превью на главной собирает [ProjectCard](src/components/project-card.tsx). Изображения и шрифт Geist загружаются локально.

- Скриншоты [Moodila](https://github.com/krunpy0/moodila/tree/main/docs/screenshots) и [ScanINN](https://github.com/krunpy0/company-search/tree/main/docs/screenshots) хранятся в WebP. Значок Moodila взят из каталога `frontend/public` проекта.
- [F1 Notify Bot](https://github.com/il1mated/f1-notify-bot) открывается на исходном снимке из папки `f1 nofity bot`. Остальные слайды отрисованы функциями `render_race_cover`, `render_summary_cover` и `render_help_cover` из локальной версии `result_cards.py`. Вклад krunpy указан по истории коммитов.
- [Аватар](public/images/krunpy.jpg) на главной сохранён из [профиля krunpy0 на GitHub](https://github.com/krunpy0). При смене аватара на GitHub локальная копия остаётся прежней.

## Публикация

GitHub Actions автоматически публикует статическую сборку на GitHub Pages после обновления ветки `main`. Публичный адрес — [krunpy0.github.io/portfolio-apple/](https://krunpy0.github.io/portfolio-apple/). Workflow получает базовый путь и адрес сайта из настроек Pages.

Загрузите содержимое `out/` в корень статического хостинга с поддержкой `index.html` в подпапках. Для ссылок на изображения в социальных сетях перед сборкой задайте в `.env.local` переменную `SITE_URL` с полным публичным адресом сайта. Без неё сайт работает локально и не публикует ссылки на localhost в метаданных.

На ссылках на проекты отключена предварительная загрузка. При экспорте в Windows Next.js 16.5.3 формирует каталоги с сегментами маршрута, а запрос предзагрузки ожидает единое имя файла. Обычный переход через Next.js использует доступный `index.txt`. После обновления Next.js это поведение можно перепроверить с помощью `npm test`.
