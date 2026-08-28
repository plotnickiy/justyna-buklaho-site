# DESIGN_SPEC.md — Visual System сайту Justyna Bukłaho

Основні visual references: **mockup.png** (корінь проєкту) та цей документ.
Основний Hero asset: **general_Justyna.png** (корінь проєкту) → оптимізований в
`public/images/general-justyna.jpg` через `npm run optimize:images`.

Позначення: **FACT** — фактично реалізовано в коді; **REFERENCE** — визначено
mockup.png; **CONSTRAINT** — не можна змінювати без окремого запиту користувача.

---

## 1. Layout — FACT

- Next.js App Router, маршрут `src/app/[lang]/...`, локалі `pl` та `en`.
- Композиція: фіксований лівий sidebar (desktop) + основний контент праворуч.
- Контент: `lg:pl-[280px] xl:pl-[300px]`, обгортка `flex min-h-screen flex-col`,
  `<main className="flex-1">`, футер внизу (`src/app/[lang]/layout.tsx`).
- Головна сторінка (послідовність секцій, `src/app/[lang]/page.tsx`):
  Hero → SectionDivider → HelpAndProcess → About → SectionDivider → Offer →
  BlogTeaser → SectionDivider → Contact.
- Секції мають `id` + `scroll-mt` для anchor-навігації; глобально
  `section[id] { scroll-margin-top: 84px }` (globals.css).

## 2. Desktop Sidebar — FACT

Компонент: `src/components/layout/Sidebar.tsx`. Фіксований
`fixed inset-y-0 left-0 z-40`, видимий лише `lg:flex`,
ширина `w-[280px]` (lg) / `w-[300px]` (xl), `overflow-y-auto`.

- Фон: клас `.sidebar-watercolor` — шаруючі radial-gradiєнти поверх
  linear-gradient `#f0dd9f → #e9c968 → #eccd72 → #e5c262` (гірчична акварель).
- Логотип: `/redesign/icons/logo.svg` (88px), під ним ім'я "Justyna Bukłaho"
  — font-serif, uppercase, `tracking-[0.3em]`, колір pine; нижче роль
  (`dict.brand.role`), 10px uppercase `tracking-[0.32em]`.
- Перемикач мови PL / EN (12px bold uppercase, активна мова pine, інша pine/50).
- Навігація "stem-line": вертикальна лінія `bg-pine/20` ліворуч, пункти з
  круглими маркерами 17px (фон `#ecd58e`), активний — pine заливка;
  текст 13px `tracking-[0.12em]`. Активна секція визначається
  IntersectionObserver (`rootMargin: -25% 0px -60% 0px`).
- Пункти: W czym pomagam / Jak wygląda wsparcie / O mnie / Oferta / Kontakt /
  Publikacje (окрема сторінка blog).
- CTA "Warunki konsultacji" — rounded-full, `border border-pine/45`,
  uppercase 10.5px bold, hover: заливка pine, текст cream.
- Низ: `icon-heart.svg`, tagline, телефон (`site.phoneDisplay`),
  декор `decor-sidebar-plant.svg` (62% ширини).

## 3. Mobile Navigation — FACT

Компонент: `src/components/layout/MobileHeader.tsx`. `sticky top-0 z-50`,
`lg:hidden`.

- Верхня панель: `bg-cream/95 backdrop-blur-sm`, знизу `border-gold/25`.
- Логотип 34px + ім'я serif 15px uppercase; роль 8.5px.
- PL / EN перемикач (11px bold) + кнопка-бургер 40px кругла
  (`border-pine/30`), іконка SVG 18×14, стан open → хрестик.
- Меню: slide-down панель `bg-cream` з `border-t border-gold/20`;
  пункти 14px з кружечками-маркерами 7px (`border-pine/40`), hover `bg-gold/10`.
- У меню також: телефон, посилання "Warunki konsultacji" (underline gold),
  CTA rounded-full `bg-pine` текст cream.

## 4. Typography — FACT

- Шрифти через `next/font/google` (`src/app/[lang]/layout.tsx`):
  - **Cormorant Garamond** (400/500/600) → `--font-cormorant` → `--font-serif`:
    заголовки, brand, lead-абзаци.
  - **Lato** (300/400/700) → `--font-lato` → `--font-sans`: body, навігація,
    дрібні підписи.
- Body: font-sans, колір `--color-bark`, фон `--color-cream`.

## 5. CSS Color Tokens — FACT (`src/app/globals.css`, Tailwind 4 `@theme`)

| Token | HEX | Роль |
|---|---|---|
| `--color-cream` | `#f8f1e6` | основний background сайту (body) |
| `--color-cream-soft` | `#fcfaf1` | light surface (картки, панелі) |
| `--color-cream-deep` | `#f4eed9` | темніший кремовий акцент |
| `--color-gold` | `#d9a94a` | акценти, роздільники, маркери |
| `--color-gold-deep` | `#b98a2e` | глибше золото |
| `--color-pine` | `#2e5b33` | основний текст/акцент (зелений) |
| `--color-pine-deep` | `#234a28` | темніший pine |
| `--color-sage` | `#7d8f60` | шавлія (допоміжний зелений) |
| `--color-fern` | `#9caf83` | папороть (світлий зелений) |
| `--color-bark` | `#56644d` | основний колір тексту body |

Додаткові не-токенні кольори (FACT): фонова акварель sidebar
`#f0dd9f / #e9c968 / #eccd72 / #e5c262`; маркери nav `#ecd58e`.

## 6. Background / Surfaces — FACT + CONSTRAINT

- **FACT:** `#F8F1E6` (`--color-cream`) — основний background (заданий на body).
- **FACT:** `#FCFAF1` (`--color-cream-soft`) — light surface для карток/панелей.
- **CONSTRAINT:** не замінювати ці значення, не додавати нових фонових
  палітр; усі нові поверхні мають використовувати наявні токени.

## 7. Hero — FACT

Компонент: `src/components/sections/Hero.tsx`. Побудований навколо
`/images/general-justyna.jpg` (оптимізований `general_Justyna.png`, 1600×1067).
Фото вже містить акварельний фон і великий негативний простір ліворуч.

- **Desktop/tablet (`md:block`):** одне цілісне зображення на всю ширину
  (`w-full h-auto`, `priority`, sizes `1160px` на 1280px+); текст позиціонується
  абсолютно в лівому негативному просторі (`max-w-[42%]`, px-8/lg-14/xl-20):
  H1 + gold line–heart–line + CTA (`/${lang}/rezerwacja`) + GhostLink
  (warunki-konsultacji).
- **Mobile (`md:hidden`):** спочатку текст (H1 30px, роздільник, кнопки),
  потім зображення в контейнері `aspect-[4/3]` з
  `object-cover object-[74%_22%]` — crop сфокусований праворуч, щоб зберегти
  обличчя.
- **CONSTRAINT:** не міняти композицію (текст у негативному просторі / crop
  `74% 22%`) без окремого запиту.

## 8. botanical-divider.webp та watercolor/botanical assets — FACT

- `src/components/ui/SectionDivider.tsx`: `/images/decor/botanical-divider.webp`
  (460×282), показ у вікні фіксованої висоти `h-20 md:h-24` з
  `overflow-hidden` та `mix-blend-multiply` (зливається з фоном). Використаний
  між секціями головної.
- Інші decor-assetи (FACT, усі в `public/`):
  - `images/decor/` — `botanical-branch.webp`, `botanical-corners.webp`,
    `watercolor-texture.webp`;
  - `images/decor/bright/` — набір яскравих webp (wreath, garland, frames…);
  - `redesign/decor/` — SVG (`decor-umbel`, `decor-vine`, `decor-sprig`,
    `decor-leaves`, `decor-sidebar-plant`);
  - `redesign/icons/` — лінійні SVG-іконки (`icon-heart`, `icon-leaf-circle`,
    `icon-calendar`, `logo.svg` тощо);
  - фото: `images/o-mnie.jpg`, `images/about-justyna-tree.jpg`.
- **CONSTRAINT:** не видаляти і не перейменовувати жоден asset; не додавати
  stock images — тільки наявні watercolor/botanical матеріали та фото Justyna.

## 9. Section Spacing — FACT

- `section[id] { scroll-margin-top: 84px }` глобально; локальні
  `scroll-mt-24` на окремих секціях.
- Типова секція (напр. About): `mx-auto max-w-6xl`, `px-6 lg:px-12`,
  `py-10 md:py-12`, внутрішні gap `gap-6/8`.
- SectionDivider між великими блоками — вертикальний ритм h-20/h-24.
- Hero — повнокадровий, без додаткового вертикального padding.

## 10. Responsive Behavior — FACT

- Брейкпоінти Tailwind: `md` (Hero перемикається на єдину композицію),
  `lg` (з'являється sidebar, зникає MobileHeader; контент отримує
  `pl-[280px]`), `xl` (sidebar 300px, H1 44px).
- `< lg`: sticky MobileHeader замість sidebar; Hero = текст → 4:3 crop.
- `prefers-reduced-motion: reduce` — вимикає `scroll-behavior: smooth`.
- Дрібна типографіка масштабується точково (lg/xl варіанти), не через fluid
  clamp.

## 11. Відомі розбіжності — REFERENCE vs FACT

- **REFERENCE:** mockup.png визначає еталонну композицію sidebar, Hero,
  ритм секцій і watercolor-палітру. Поточна реалізація слідує mockup.
- **FACT (розбіжність):** OG image у metadata вказує на
  `/images/hero-justyna-optimized.jpg`, а актуальний Hero використовує
  `/images/general-justyna.jpg` — OG потребує синхронізації (див. TASKS.md P0).
- **FACT:** `not-found.tsx` ще не локалізований (жорстко прописаний `href="/pl"`
  і змішаний підпис "Strona główna / Home") — див. TASKS.md P0.
- **CONSTRAINT:** фінальний арбітр будь-яких візуальних розбіжностей —
  mockup.png; visual QA порівнюється з ним (див. TASKS.md P1).

## 12. Загальні Visual Constraints (CONSTRAINT — резюме)

- Зберігати watercolor/botanical visual identity в усіх нових елементах.
- Не проводити масштабний redesign без прямого запиту користувача.
- Не використовувати stock images; не видаляти наявні assets.
- Нові кольори — тільки через наявні токени з п. 5 (за потреби — окреме
  узгодження нового токена).
- Типографіка: serif = заголовки/бренд (Cormorant Garamond), sans = текст
  (Lato); uppercase + широкий tracking для дрібних підписів.
- Декоративні роздільники та іконки — тільки з `redesign/icons` та
  `images/decor`, у стилі "лінія–серце–лінія".

- H1 (Hero): serif, 32px → lg 40px → xl 44px, medium, `leading-[1.26]`, pine.
- H2 секцій (SectionHeading): serif, 22px → md 26px, uppercase,
  `tracking-[0.28em]`, pine; під ним золотий роздільник "лінія–серце–лінія"
  (`h-px w-16 bg-gold/70` + `icon-heart.svg`).
- Lead-абзаци: serif ~21px `leading-[1.5]` pine; body-текст ~14.5px
  `leading-[1.9]`.
- Дрібні підписи: uppercase з широким letter-spacing (0.18–0.32em).
- Блог: клас `.article-body` — 15px / line-height 1.9, h2 serif pine 1.55rem,
  маркери списків — золоті крапки, посилання pine з gold underline.
- `::selection` — `rgba(217, 169, 74, 0.35)`.
