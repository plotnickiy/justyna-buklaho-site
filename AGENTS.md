# AGENTS.md — Правила роботи з проєктом

## Проєкт
- Сайт на **Next.js** (Next 15, React 19, Tailwind CSS 4).
- Дві мови сайту: **PL** та **EN**.

## Спілкування
- Спілкуватися з користувачем **українською мовою**.

## Обов'язкові скіли агента (`.agent/skills/`)
На початку кожної сесії та під час написання або рефакторингу коду обов'язково керуватися правилами з:
- [`.agent/skills/nextjs-tailwind.md`](./.agent/skills/nextjs-tailwind.md) — правила Next.js App Router (RSC за замовчуванням), сувора дизайн-система Tailwind CSS 4 (заборона дробових класів типу `text-[12.5px]`, шкала Tailwind та кольори бренду `pine`, `cream`, `gold`) і правила для зображень.
- [`.agent/skills/accessibility-a11y.md`](./.agent/skills/accessibility-a11y.md) — чеклист контрастності WCAG 2.1 AA, обов'язковий `focus-visible`, семантичні теги та унікальні `aria-label`.
- [`.agent/skills/workflow-sync.md`](./.agent/skills/workflow-sync.md) — автоматичне оновлення `PROJECT_STATUS.md`, перевірка `npm run build` та запуск `sync_to_flash.bat` після кожної завершеної задачі.

## Visual references та assets
- Основні visual references: **приклад.jpeg**, **mockup.png** та **DESIGN_SPEC.md**.
- Основний Hero asset: **general_Justyna.png** (`public/images/general-justyna.jpg`).
- **Не використовувати stock images.**

## Дизайн та контент
- Зберігати **watercolor/botanical visual identity**.
- **Не додавати testimonials.**
- **Не робити масштабний redesign** без прямого запиту користувача.

## Процес роботи
- Перед змінами **перевіряти фактичний стан коду** (не покладатися на припущення).
- Після суттєвих змін **перевіряти build** (`npm run build`).
- Після кожної завершеної задачі **оновлювати `PROJECT_STATUS.md`** та **запускати `sync_to_flash.bat`**.
- **Не переписувати архітектуру** без необхідності.

## Команди (підтверджені в package.json)
- `npm run dev` — запуск dev-сервера (`next dev`)
- `npm run build` — production build (`next build`)
- `npm run start` — запуск production-сервера (`next start`)
- `npm run optimize:images` — оптимізація зображень (`node scripts/optimize-images.mjs`)
