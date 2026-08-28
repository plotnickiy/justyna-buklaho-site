# AGENTS.md — Правила роботи з проєктом

## Проєкт
- Сайт на **Next.js** (Next 15, React 19, Tailwind CSS 4).
- Дві мови сайту: **PL** та **EN**.

## Спілкування
- Спілкуватися з користувачем **українською мовою**.

## Visual references та assets
- Основні visual references: **mockup.png** та **DESIGN_SPEC.md**.
- Основний Hero asset: **general_Justyna.png**.
- **Не використовувати stock images.**

## Дизайн та контент
- Зберігати **watercolor/botanical visual identity**.
- **Не додавати testimonials.**
- **Не робити масштабний redesign** без прямого запиту користувача.

## Процес роботи
- Перед змінами **перевіряти фактичний стан коду** (не покладатися на припущення).
- Після суттєвих змін **перевіряти build**.
- **Не переписувати архітектуру** без необхідності.

## Команди (підтверджені в package.json)
- `npm run dev` — запуск dev-сервера (`next dev`)
- `npm run build` — production build (`next build`)
- `npm run start` — запуск production-сервера (`next start`)
- `npm run optimize:images` — оптимізація зображень (`node scripts/optimize-images.mjs`)
