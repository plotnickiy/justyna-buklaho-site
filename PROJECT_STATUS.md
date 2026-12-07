# PROJECT_STATUS.md — Поточний стан проєкту Justyna Bukłaho

> **Останнє оновлення**: 07.12.2026 (ПК: фікси великих моніторів + фінальний вигляд CTA сайдбара: pill-кнопка запису та підкреслене посилання на умови, `npm run build` OK)  
> **Робоча гілка Git**: `master` (злито з `redesign-agent-proposal`)  
> **Базова гілка**: `master`

---

## 1. Загальна інформація про проєкт

* **Тип сайту**: Професійний лендинг-портфоліо психотрауматологині Justyna Bukłaho (м. Августів, Польща).
* **Стек**:
  * **Next.js**: `15.5.29` (App Router, архітектура `src/app/[lang]/...`)
  * **React**: `19.1.10`
  * **Стилізація**: Tailwind CSS `4.1.11` (змінні у `@theme` в `src/app/globals.css`)
  * **Мови контенту**: Двомовний — **PL** (польська, основна) та **EN** (англійська)
  * **Шрифти**: Self-hosted `@fontsource/cormorant-garamond` (400/500/600) + `@fontsource/lato` (300/400/700) з підтримкою `latin-ext` (без залежності від Google Fonts)
* **Система скілів агента (`.agent/skills/`)**:
  * [`.agent/skills/nextjs-tailwind.md`](./.agent/skills/nextjs-tailwind.md) — правила Next.js App Router, сувора шкала Tailwind CSS та правила для зображень.
  * [`.agent/skills/accessibility-a11y.md`](./.agent/skills/accessibility-a11y.md) — стандарт WCAG 2.1 AA, `focus-visible`, семантика та `aria-label`.
  * [`.agent/skills/workflow-sync.md`](./.agent/skills/workflow-sync.md) — регламент верифікації `npm run build`, оновлення `PROJECT_STATUS.md` та запуску `sync_to_flash.bat`.

---

## 2. Поточний стан Git та історія змін

* **Активна гілка**: `master` (коміт `49ccf68`, `origin: https://github.com/plotnickiy/justyna-buklaho-site.git`)
* **Останні етапи**:
  * Впровадження модульної системи скілів `.agent/skills/` (`nextjs-tailwind.md`, `accessibility-a11y.md`, `workflow-sync.md`) та стандартизація класів Tailwind (05.11.2026, ноутбук).
  * Адаптація візуальної композиції, сайдбара, Hero та структури секцій під цільовий референс `приклад.jpeg` (05.11.2026, ноутбук).
  * `e58d3d7` — `feat(ux-ui): improve accessibility, tablet layout, language switch and interactions`
  * `ea18e96` — `Initial project snapshot`

---

## 3. Реалізовані зміни (сесія 05.11.2026, ноутбук)

1. **Створення системи скілів `.agent/skills/`**:
   * Створено [`.agent/skills/nextjs-tailwind.md`](./.agent/skills/nextjs-tailwind.md), [`.agent/skills/accessibility-a11y.md`](./.agent/skills/accessibility-a11y.md) та [`.agent/skills/workflow-sync.md`](./.agent/skills/workflow-sync.md).
   * Посилання на скіли прописано у [`ANTIGRAVITY_WORKFLOW.md`](./ANTIGRAVITY_WORKFLOW.md) та [`AGENTS.md`](./AGENTS.md) для автоматичного зчитування на початку кожної сесії.
   * Компоненти головної сторінки очищено від дробових micro-класів (`text-[12.5px]` тощо) та переведено на стандартну шкалу Tailwind (`text-xs`, `text-sm`, `text-base`, `text-lg`, `text-xl`, `text-2xl`, `text-3xl`).

2. **Статичний лівий сайдбар без внутрішнього скролу (`src/components/layout/Sidebar.tsx`, `src/app/globals.css`)**:
   * Сайдбар переведено у строгий режим `h-screen overflow-hidden flex flex-col justify-between` без власної вертикальної смуги прокрутки.
   * Ботанічну ілюстрацію (`botanical-vertical-spray-bright.webp`) винесено в `pointer-events-none absolute` шар, щоб декор ніколи не виштовхував контент.

3. **Логіка дерева сайту та активні стани для PL та EN (`src/components/layout/Sidebar.tsx`, `src/components/layout/MobileHeader.tsx`, `src/app/[lang]/page.tsx`)**:
   * Обидві мовні версії (`/pl` та `/en`) мають дзеркальну логіку та ідентичні якорні посилання на всі 6 секцій головної сторінки (`#w-czym-pomagam`, `#jak-wyglada-wsparcie`, `#o-mnie`, `#oferta`, `#publikacje`, `#kontakt`).
   * Перший пункт дерева (`#w-czym-pomagam`) активний одразу при відкритті сторінки у верхній зоні Hero.

4. **Адаптивність фотографії та композиція Hero (`src/components/sections/Hero.tsx`)**:
   * Плавне масштабування портрета під розміри вікна браузера (`md:h-[clamp(410px,43vw,580px)] md:max-h-[76vh] md:min-h-[400px]`, `object-cover object-[76%_16%] lg:object-[78%_16%]`), фірмовий роздільник `──────── ♡ ────────` під `h1` та ботанічний декор у куті.

5. **Розділення `HelpAndProcess.tsx` на дві окремі повноширинні секції (`#w-czym-pomagam` та `#jak-wyglada-wsparcie`)** та оновлення секцій `About`, `Offer`, `Contact`, `SectionHeading`, `SectionDivider`, `Footer` під референс `приклад.jpeg`.

6. **Аудит графічних ресурсів `public/redesign/` та створення 5 повносторінкових візуальних макетів сайту на базі `mockup.png` (06.11.2026)**:
   * Проведено повний аналіз існуючих акварельних та векторних файлів у `public/redesign/decor/`, `public/redesign/icons/` та `public/images/decor/bright/`.
   * Згенеровано 5 повносторінкових макетів усього сайту (`public/redesign/mockups/full_site_option_1..5.png`) для наочного вибору цільового оформлення роздільників, іконок та карток.

7. **Генерація авторського ботанічно-акварельного набору Antigravity Kit та пакета промптів для Gemini / Flow (07.12.2026)**:
   * Згенеровано 5 стилістично узгоджених акварельних аркушів на чисто білому фоні (`#FFFFFF`) у єдиній палітрі сайту (`pine`, `sage`, `fern`, `gold`, `ochre`): [`public/redesign/antigravity-kit/sheet_01_logo_accents.png`](./public/redesign/antigravity-kit/sheet_01_logo_accents.png) – [`sheet_05_dividers_contact.png`](./public/redesign/antigravity-kit/sheet_05_dividers_contact.png).
   * Створено [`public/redesign/GEMINI_PROMPT_PACK.md`](./public/redesign/GEMINI_PROMPT_PACK.md) зі Style Lock та 5 промптами для генерації альтернативних варіацій у Gemini / Flow.

8. **Етап 1 — Нарізка у прозорі WebP та повна інтеграція акварельного набору в сайт (07.12.2026)**:
   * Написано скрипт [`scripts/slice-botanical-kit.mjs`](./scripts/slice-botanical-kit.mjs), який програмно перевів білий фон 5 аркушів у прозорий alpha-канал і нарізав 20 оптимізованих файлів у [`public/images/botanical-kit/`](./public/images/botanical-kit).
   * Оновлено [`Sidebar.tsx`](./src/components/layout/Sidebar.tsx), [`MobileHeader.tsx`](./src/components/layout/MobileHeader.tsx), [`Hero.tsx`](./src/components/sections/Hero.tsx), [`HelpAndProcess.tsx`](./src/components/sections/HelpAndProcess.tsx), [`Offer.tsx`](./src/components/sections/Offer.tsx), [`Contact.tsx`](./src/components/sections/Contact.tsx), [`Footer.tsx`](./src/components/layout/Footer.tsx), [`SectionHeading.tsx`](./src/components/ui/SectionHeading.tsx), [`SectionDivider.tsx`](./src/components/ui/SectionDivider.tsx), [`CTAButton.tsx`](./src/components/ui/CTAButton.tsx), [`layout.tsx`](./src/app/[lang]/layout.tsx) та [`PostCard.tsx`](./src/components/blog/PostCard.tsx).

9. **Етап 2 — Інтерактивний розклад вільних дат, календар групових подій та покращений блог (07.12.2026)**:
   * **Вільні дати та типи зустрічей (`/[lang]/rezerwacja`)**: створено [`content/schedule/availability.json`](./content/schedule/availability.json), спільні календарні утиліти [`src/lib/calendar.ts`](./src/lib/calendar.ts), оновлено [`src/lib/booking.ts`](./src/lib/booking.ts) та [`BookingFlow.tsx`](./src/components/booking/BookingFlow.tsx) (фільтр типів зустрічей, календар місяця, слоти з підтримуваними видами консультацій та форма заявки з `mailto:`-підготовкою).
   * **Календар групових подій (`/[lang]/wydarzenia` + `#wydarzenia`)**: створено [`content/events/pl.json`](./content/events/pl.json), [`content/events/en.json`](./content/events/en.json), [`src/lib/events.ts`](./src/lib/events.ts), [`EventsTeaser.tsx`](./src/components/sections/EventsTeaser.tsx), [`EventsCalendarView.tsx`](./src/components/events/EventsCalendarView.tsx) та сторінку [`src/app/[lang]/wydarzenia/page.tsx`](./src/app/[lang]/wydarzenia/page.tsx) (режими «Список / Календар», фільтр «Усі / Стаціонарно / Онлайн», модалка запису на групову подію).
   * **Блог і навігація**: додано категорії та розрахунок часу читання в [`src/lib/blog.ts`](./src/lib/blog.ts), `content/blog/{pl,en}/*.mdx`, [`BlogList.tsx`](./src/components/blog/BlogList.tsx) та [`src/app/[lang]/blog/[slug]/page.tsx`](./src/app/[lang]/blog/[slug]/page.tsx); додано 7-й пункт дерева `Wydarzenia` / `Events` у `Sidebar.tsx` та `MobileHeader.tsx` зі збереженням `h-screen overflow-hidden`.
   * **Перевірка збірки**: `npm run build` завершився успішно (`19/19` статичних SSG-сторінок).

10. **Фінальне доопрацювання композиції та мобільної адаптації (07.12.2026)**:
    * **Hero та Sidebar (`Hero.tsx`, `Sidebar.tsx`, `CTAButton.tsx`)**: на десктопі прибрано кнопку `Warunki konsultacji` з Hero, серце-роздільник під `<h1>` та кутовий декор; фото Hero масштабується пропорційно до ширини вікна/зуму й плавно перетікає в наступну секцію без `<SectionDivider>`; постійну кнопку `Umów konsultację` / `Book a consultation` додано в лівий сайдбар над `Warunki konsultacji`.
    * **About & Offer (`About.tsx`, `Offer.tsx`, `layout.tsx`)**: заголовок із сердечком у `About` відцентровано над текстовою колонкою; фото `About` пропорційно масштабується й працює єдиним оверлеєм із текстом зліва на десктопі та мобільному; прибрано кнопки CTA з `Offer`, а права ботанічна гілка в `Offer` накладається вгору поверх низу фото `About`, з'єднуючи дві секції.
    * **Акварельні фони секцій і ритм (`globals.css`, `page.tsx`, `EventsTeaser.tsx`, `BlogTeaser.tsx`, `Contact.tsx`, `Footer.tsx`)**: додано класи `.section-watercolor-warm` (для `Offer`) та `.section-watercolor-gold` (для `Contact` і `Footer` у тон лівої панелі); прибрано роздільник після `Offer` і сердечко під заголовком `Ostatnie publikacje` / `Latest publications`.
    * **Мобільна компактність (`MobileHeader.tsx`, `HelpAndProcess.tsx`, `PostCard.tsx`, `Contact.tsx`, `Hero.tsx`)**: зменшено `PL / EN` перемикач у шапці (без наїзду на бренд); у Hero-секції прибрано кнопку та іконку `Warunki konsultacji` / `Consultation terms` повністю на мобільних і планшетах — у нижній частині фото Hero на мобільних залишено лише одну компактну круглу іконкову кнопку запису (`rezerwacja`), тоді як умови консультацій доступні в боковій панелі на десктопі та у випадаючому мобільному меню; у мобільному меню прибрано телефон, а обидві кнопки розташовано поруч у 2 колонки (кругла іконка + підпис під нею); `HelpSection` переведено в сітку `2×2`, `ProcessSection` — у горизонтальні кроки, `Contact` зафіксовано в **1 рядок (3 колонки)** на мобільних.
    * **Перевірка збірки**: `npm run build` завершився успішно (`19/19` статичних SSG-сторінок, компіляція `8.0s`).

11. **Підготовка до деплою на GitHub + Vercel (07.12.2026)**:
    * **Автоматичний `metadataBase` ([`src/app/[lang]/layout.tsx`](./src/app/[lang]/layout.tsx))**: додано підтримку `VERCEL_PROJECT_PRODUCTION_URL` та `VERCEL_URL` як fallback для `NEXT_PUBLIC_SITE_URL`, щоб OpenGraph-зображення й canonical URL працювали на Vercel без додаткової ручної конфігурації.
    * **Очищення репозиторію ([`.gitignore`](./.gitignore))**: виключено `.vercel/`, `.env*.local` та важкі локальні макети/чернетки (`public/redesign/mockups/`, `public/redesign/antigravity-kit/`, `приклад.jpeg` тощо) без видалення з диска чи флешки.
    * **Git, GitHub та фінальна збірка**: `npm run build` перевірено (`19/19` SSG-сторінок), зміни закомічено в `redesign-agent-proposal`, злито fast-forward у `master`, прив'язано `origin` (`https://github.com/plotnickiy/justyna-buklaho-site.git`) та виконано `git push -u origin master` — репозиторій готовий до імпорту в Vercel.
    * **Security-оновлення для Vercel**: оновлено `next` (`15.5.4 -> 15.5.29`) та `react` / `react-dom` (`19.1.0 -> 19.1.10`) у [`package.json`](./package.json) і `package-lock.json` для проходження dependency security check на Vercel (`Vulnerable version of Next.js detected`); повторний `npm run build` пройшов чисто (`19/19` SSG-сторінок).
    * **Self-hosted шрифти для стабільної збірки на Vercel**: переведено `Cormorant Garamond` та `Lato` з `next/font/google` на пакети `@fontsource/cormorant-garamond` і `@fontsource/lato` у [`src/app/[lang]/layout.tsx`](./src/app/[lang]/layout.tsx) та [`src/app/globals.css`](./src/app/globals.css) (усунено падіння `next/font/google` `loader.js:122` на білд-сервері Vercel `iad1`).
    * **Синхронізація та очищення на основному ПК (07.12.2026)**: стягнуто актуальний стан (`master`, `49ccf68`) з флешки через `sync_from_flash.bat -NoPause`, встановлено залежності (`next ^15.5.29`, `react/react-dom ^19.1.10`, `@fontsource/*`), видалено старі локальні тестові папки від 28.11 (`maket`, `warianty`, `design`, `preview`, `decor/v3`, `preview-mockups`) для повної синхронності з репозиторієм.
    * **Фікси для великих моніторів (`Hero.tsx`, `About.tsx`, `Offer.tsx`, `BlogTeaser.tsx`, `Contact.tsx`)**: прибрано обмеження `max-w-6xl` та праве затухання на фото `Hero` і `O mnie`, щоб портрети тягнулися на 100% ширини без обрізання справа (`1920px+`); гілку в `Contact` піднято на нижній правий край `Ostatnie publikacje` (прибрано `overflow-hidden`, додано `z-20`/`z-30` і `z-10` на `BlogTeaser`); видалено зайвий декор у лівому нижньому куті `Contact`; підлаштовано відступи/ширини гілок на `1366px` і мобільній версії (`390px`) та перенос e-mail через `@<wbr />`.
    * **Фінальний вигляд CTA в десктопному сайдбарі (`Sidebar.tsx`, `globals.css`)**: головна кнопка запису «Umów konsultację» / «Book a consultation» у вигляді темно-зеленої pill-кнопки (`bg-pine text-cream`, `rounded-full`, іконка календаря) і під нею по центру тонке підкреслене посилання «Warunki konsultacji» / «Consultation terms» (`underline underline-offset-4`), прибрано тимчасові `.sidebar-lens-btn` стилі з `globals.css`; перевірено `npm run build` (`19/19` SSG) та Browser QA для PL і EN на `1366×768`.

---

## 4. Створені та відредаговані файли (сесія 05.11.2026)

* `.agent/skills/nextjs-tailwind.md` *(новий)*
* `.agent/skills/accessibility-a11y.md` *(новий)*
* `.agent/skills/workflow-sync.md` *(новий)*
* `ANTIGRAVITY_WORKFLOW.md`
* `AGENTS.md`
* `PROJECT_STATUS.md`
* `src/components/layout/Sidebar.tsx`
* `src/components/layout/MobileHeader.tsx`
* `src/components/layout/Footer.tsx`
* `src/components/sections/Hero.tsx`
* `src/components/sections/HelpAndProcess.tsx`
* `src/components/sections/About.tsx`
* `src/components/sections/Offer.tsx`
* `src/components/sections/BlogTeaser.tsx`
* `src/components/sections/Contact.tsx`
* `src/components/ui/CTAButton.tsx`
* `src/components/ui/SectionHeading.tsx`
* `src/components/ui/SectionDivider.tsx`
* `src/app/[lang]/page.tsx`
* `src/app/globals.css`
* `public/redesign/antigravity-kit/sheet_01_logo_accents.png` *(новий, 07.12.2026)*
* `public/redesign/antigravity-kit/sheet_02_help_icons.png` *(новий, 07.12.2026)*
* `public/redesign/antigravity-kit/sheet_03_process_steps.png` *(новий, 07.12.2026)*
* `public/redesign/antigravity-kit/sheet_04_large_branches.png` *(новий, 07.12.2026)*
* `public/redesign/antigravity-kit/sheet_05_dividers_contact.png` *(новий, 07.12.2026)*
* `public/redesign/GEMINI_PROMPT_PACK.md` *(новий, 07.12.2026)*
* `scripts/slice-botanical-kit.mjs` *(новий, 07.12.2026)*
* `public/images/botanical-kit/*.webp` *(20 прозорих WebP-файлів, 07.12.2026)*
* `content/schedule/availability.json` *(новий, 07.12.2026)*
* `content/events/pl.json`, `content/events/en.json` *(нові, 07.12.2026)*
* `content/blog/{pl,en}/*.mdx` *(оновлено frontmatter: `category`)*
* `src/lib/calendar.ts`, `src/lib/events.ts` *(нові, 07.12.2026)*
* `src/lib/booking.ts`, `src/lib/blog.ts`
* `src/i18n/pl.ts`, `src/i18n/en.ts`
* `src/components/booking/BookingFlow.tsx`, `src/app/[lang]/rezerwacja/page.tsx`
* `src/components/events/EventsCalendarView.tsx`, `src/components/sections/EventsTeaser.tsx`, `src/app/[lang]/wydarzenia/page.tsx` *(нові, 07.12.2026)*
* `src/components/blog/PostCard.tsx`, `src/components/blog/BlogList.tsx`, `src/app/[lang]/blog/page.tsx`, `src/app/[lang]/blog/[slug]/page.tsx`
* `src/app/[lang]/layout.tsx`, `src/app/[lang]/page.tsx`

---

## 5. Реєстр завдань

### Виконані завдання:
- [x] Аналіз структури та залежностей проєкту після імпорту.
- [x] UX/UI та фронтенд-аудит зі звітом пріоритетів.
- [x] Створення гілки `redesign-agent-proposal` для безпечної розробки.
- [x] Виправлення критичних багів навігації, доступності (a11y) та контрасту.
- [x] Налаштування системи синхронізації для мобільної розробки (ПК ↔ Ноутбук).
- [x] Детальний аналіз референсу `приклад.jpeg` та приведення всіх секцій у відповідність до нього.
- [x] Фіксація лівого сайдбара (`h-screen overflow-hidden`, без власного скролу, `justify-between`).
- [x] Реалізація адаптивного масштабування портрета в Hero (`clamp`, `vw/vh`, `object-position`).
- [x] Розділення `HelpAndProcess` на 2 окремі секції (`#w-czym-pomagam` та `#jak-wyglada-wsparcie`) та налаштування scroll-spy для всіх 6 пунктів дерева (PL та EN).
- [x] Створення модульної системи скілів `.agent/skills/` (`nextjs-tailwind.md`, `accessibility-a11y.md`, `workflow-sync.md`) та інтеграція в `ANTIGRAVITY_WORKFLOW.md` і `AGENTS.md`.
- [x] Успішна перевірка production-збірки `npm run build` (17/17 сторінок SSG) та синхронізація на флешку (`sync_to_flash.bat`).
- [x] Генерація 5 повносторінкових візуальних макетів сайту на базі `mockup.png` (`public/redesign/mockups/full_site_option_1..5.png`) для вибору єдиної системи акварельного декору та іконок.
- [x] Генерація авторського акварельного набору (`public/redesign/antigravity-kit/sheet_01..05.png`) та підготовка пакета промптів для Gemini / Flow (`public/redesign/GEMINI_PROMPT_PACK.md`).
- [x] **Етап 1**: Нарізка 5 акварельних аркушів у 20 прозорих WebP (`public/images/botanical-kit/`) та інтеграція в усі компоненти сайту.
- [x] **Етап 2**: Інтерактивний календар вільних дат (`/[lang]/rezerwacja`), календар групових подій (`/[lang]/wydarzenia` + `#wydarzenia`), фільтрація категорій і час читання у блозі + успішна перевірка `npm run build` (`19/19` SSG).
- [x] **Доробка композиції, пропорційності та мобільної версії**: єдині пропорційні оверлеї Hero/About, перенесення головної CTA в сайдбар, перекриття декору `Offer → About`, акварельні фони секцій, 1-рядковий мобільний `Contact` і компактні мобільні сітки.
- [x] **Локальна підготовка Git та публікація на GitHub**: налаштовано `metadataBase` під змінні Vercel, очищено `.gitignore`, виконано коміт у `redesign-agent-proposal`, fast-forward злиття в `master`, прив'язано `origin` (`https://github.com/plotnickiy/justyna-buklaho-site.git`) і запушено `master`.
- [x] **Адаптація під великі монітори та фінальні CTA сайдбара**: повноширинні фото Hero та `O mnie`, коректне накладання гілок декору, темно-зелена pill-кнопка запису й підкреслене посилання умов у `Sidebar.tsx`, перевірка `npm run build` та Browser QA (`1366×768`, `1920×1080`, `390×844`).

### Відкриті завдання (Next Steps):
- [x] **Перший деплой на Vercel (`READY`)**: задеплоєно на `https://justyna-buklaho-site.vercel.app/pl` та `/en`.
- [ ] **Перевірка живого сайту та подальші правки**: переглянути задеплоєний сайт на Vercel і узгодити фінальні правки або перехід до Етапу 3.
- [ ] **Етап 3 — Зручна панель керування для власниці (CMS) + реальні заявки**: підключення Sanity Studio (`/studio`) або Keystatic + Cal.com та відправка заявок через Resend замість `mailto:`.
- [ ] **Етап 4 — Фінальний контент, RODO/SEO та власний домен**: заповнення фінальними матеріалами Юстини (PL/EN), політика конфіденційності / RODO, `sitemap.xml`, `robots.txt` та підключення власного домену на Vercel.
