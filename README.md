# Denta — сайт стоматологической клиники

Одностраничный сайт клиники на React + Vite. Продакшен: https://dentastomatology.vercel.app/

## Запуск

```bash
npm install
npm run dev      # локальный сервер разработки
npm run build    # сборка в dist/
npm run lint     # проверка oxlint
```

Сайт деплоится на Vercel из ветки `main`.

## Где менять контент

Тексты, цены, врачи, отзывы и контакты лежат в `src/data.js`. Компоненты в `src/components/` их только выводят.

Поля, которые нужно заполнить реальными данными (пустые просто не показываются на сайте):

| Где | Поле | Что это |
| --- | --- | --- |
| `CLINIC` | `ratingSource`, `reviewsUrl` | Площадка с рейтингом и ссылка на отзывы |
| `CLINIC` | `telegram`, `whatsapp` | Ссылки на мессенджеры |
| `CLINIC` | `legalName`, `license` | Юрлицо и номер лицензии (обязательно для медклиники) |
| `DOCTORS` | `photo` | Портреты врачей в `public/assets/doctors/` |
| `CASES` | `beforePhoto`, `afterPhoto` | Реальные фото «до и после» (с согласия пациентов) |
| `REVIEWS` | `date`, `source` | Дата и площадка отзыва |

Картинки кладутся в `public/assets/` и указываются путём от корня, например `'/assets/doctors/sokolova.jpg'`.
