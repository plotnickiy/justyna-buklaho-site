# JUSTYNA BUKŁAHO WEBSITE — AGENT HANDOFF

## 1. PROJECT STATUS

The project is already implemented.

DO NOT rebuild the project from scratch.

DO NOT redesign the site from scratch.

The goal is to CONTINUE DEVELOPMENT of the existing implementation.

The original visual reference is:

`mockup.png`

The existing implementation should remain visually close to that reference.

Before making substantial changes, inspect the existing code and run the application.

---

## 2. TECH STACK

Current stack:

* Next.js 15
* App Router
* TypeScript
* Tailwind CSS 4
* Node.js
* React
* MDX for blog content
* local assets
* responsive design
* i18n with Polish and English routes

Current main routes:

```text
/pl
/en

/pl/blog
/en/blog

/pl/blog/[slug]
/en/blog/[slug]

/pl/rezerwacja
/en/rezerwacja

/pl/warunki-konsultacji
/en/warunki-konsultacji
```

---

## 3. MAIN PROJECT STRUCTURE

```text
src/
├── app/
│   └── [lang]/
├── components/
│   ├── layout/
│   ├── sections/
│   ├── ui/
│   ├── booking/
│   └── blog/
├── i18n/
├── lib/
└── styles/

content/
└── blog/
    ├── pl/
    └── en/
```

Important files include:

```text
src/lib/site.ts
src/lib/blog.ts
src/lib/booking.ts
src/i18n/
src/styles/globals.css
```

---

# 4. VISUAL DESIGN

The original visual reference is `mockup.png`.

The visual concept is:

* premium
* calm
* therapeutic
* botanical
* watercolor
* warm cream background
* mustard/yellow sidebar
* dark green typography
* sage botanical elements
* elegant serif headings
* light sans-serif body text

The design is based on:

* persistent desktop left sidebar
* large content area on the right
* botanical decoration
* watercolor textures
* elegant serif typography
* restrained animations
* generous whitespace

IMPORTANT:

The reference image is the visual source of truth.

Do not make arbitrary redesign decisions.

When changing components, preserve:

* proportions
* spacing
* typography
* colors
* image positioning
* decorative composition
* visual hierarchy

Use:

`match reference first, improve second`

---

# 5. EXISTING SIDEBAR

Desktop:

* fixed/sticky left sidebar
* approximately 20% of viewport width
* mustard/yellow watercolor background
* logo at top
* Justyna Bukłaho name
* Psychotraumatolog caption
* PL / EN switcher
* vertical section navigation
* active section indicator
* botanical decoration near bottom
* heart / relationship statement

Mobile:

* sidebar becomes compact mobile header
* burger menu
* responsive navigation

Do not remove or fundamentally redesign this system.

---

# 6. MAIN SECTIONS

Current homepage contains:

1. Hero
2. W czym pomagam
3. Jak wygląda wsparcie
4. O mnie
5. Oferta / konsultacje
6. Ostatnie publikacje
7. Kontakt
8. Footer

Testimonials / Opinie MUST NOT be added.

There are currently no real testimonials.

Never invent testimonials.

---

# 7. HERO

Hero contains:

* main serif heading
* decorative divider
* consultation CTA
* Justyna photograph
* watercolor-style visual treatment

Primary CTA:

`UMÓW KONSULTACJĘ`

This CTA is for booking.

---

# 8. CONSULTATION

There are two distinct concepts:

### UMÓW KONSULTACJĘ

Booking CTA.

Current destination:

```text
/[lang]/rezerwacja
```

### WARUNKI KONSULTACJI

Information about consultation terms.

Current destination:

```text
/[lang]/warunki-konsultacji
```

Do NOT merge these two concepts.

---

# 9. BOOKING ARCHITECTURE

Current implementation contains:

```text
src/lib/booking.ts
```

There is a `BookingProvider` abstraction.

Current provider is an informational/mock provider.

The architecture is intended to support future:

* date selection
* time selection
* available slots
* client information
* booking submission
* API/backend integration

Do not replace the architecture with hardcoded UI.

The existing interface should remain extensible.

---

# 10. BLOG

Blog already exists.

Routes:

```text
/[lang]/blog
/[lang]/blog/[slug]
```

Homepage includes a small "latest publications" teaser.

Current source:

```text
content/blog/pl/
content/blog/en/
```

Blog abstraction is in:

```text
src/lib/blog.ts
```

UI should depend on post interfaces/functions, not directly on the storage mechanism.

Current approach:

MDX/local content.

Future recommended CMS:

Sanity.

DO NOT connect Sanity yet unless explicitly requested.

The architecture should allow replacing the content source later without rebuilding the Blog UI.

---

# 11. INTERNATIONALIZATION

Supported languages:

* Polish
* English

Polish is the primary language.

Routes:

```text
/pl
/en
```

All user-facing text must be localized.

Make sure Polish diacritics remain correct:

```text
ą ć ę ł ń ó ś ź ż
```

Do not use machine translation at runtime.

---

# 12. IMAGES

Use existing local assets.

Main images:

```text
hero-justyna.jpg
about-justyna-tree.png
```

Do not replace them with stock photography.

Do not invent image assets.

Images have already been optimized where appropriate.

---

# 13. DECORATIVE ASSETS

Important assets exist under:

```text
public/images/
public/redesign/icons/
public/redesign/decor/
```

These include:

* watercolor botanical decorations
* leaves
* flowers
* branches
* sidebar plants
* vine
* sprigs
* calendar
* heart
* phone
* mail
* location pin
* service icons
* process icons

Prefer the existing assets over generic icon libraries.

---

# 14. IMPORTANT VISUAL FIXES ALREADY MADE

The previous agent fixed:

### Vine line

The decorative vine line between process steps was moved behind the circular step elements so it no longer overlaps headings/circles incorrectly.

### WebP decorative backgrounds

Some WebP decorations had visible rectangular cream backgrounds.

The implementation uses appropriate blending / positioning so they visually merge with the section background.

Do not accidentally reintroduce these issues.

---

# 15. SEO

Current implementation includes:

* metadata
* Open Graph
* canonical
* language alternates
* blog metadata
* JSON-LD Person
* favicon

Do not remove these features while editing unrelated parts.

---

# 16. ACCESSIBILITY

Current project should preserve:

* semantic HTML
* proper headings
* alt text
* keyboard navigation
* focus states
* accessible form labels
* responsive interaction

Do not sacrifice accessibility for visual effects.

---

# 17. CURRENT KNOWN STATE

The previous agent reported:

* production build succeeds
* 17 static pages generated
* Polish works
* English works
* desktop works
* mobile 390px tested
* root redirects to `/pl`
* language switching works
* booking CTA works
* blog works
* local images load
* local SVGs load
* Polish diacritics work

However:

THIS REPORT IS NOT THE SAME AS YOUR OWN VERIFICATION.

Before significant modifications:

1. inspect the repository;
2. run the application;
3. verify the current state;
4. compare against `mockup.png`.

---

# 18. DEVELOPMENT RULES

When continuing the project:

1. Do not rebuild working features unnecessarily.
2. Do not replace the architecture without a concrete reason.
3. Do not redesign the visual identity.
4. Reuse existing assets.
5. Keep PL and EN synchronized.
6. Keep Blog abstraction intact.
7. Keep Booking abstraction intact.
8. Avoid unnecessary dependencies.
9. Avoid turning the entire application into client components.
10. Check responsive behavior after visual changes.

---

# 19. LANGUAGE FOR COMMUNICATION

IMPORTANT:

The USER communicates with the development agent in Ukrainian.

The website itself is:

* Polish
* English

Therefore:

* communicate with the user in Ukrainian;
* write website content in Polish/English;
* code comments may be English;
* do not respond to the user in Russian.

---

# 20. BEFORE CHANGING CODE

For every substantial task:

1. Inspect the relevant existing implementation.
2. Identify dependencies.
3. Understand the existing visual pattern.
4. Make the smallest appropriate change.
5. Run/build the application.
6. Verify the affected pages.
7. Check that PL and EN remain functional.

Do not blindly overwrite existing files.

---

# 21. PRIORITY ORDER

When making decisions, prioritize in this order:

1. Existing user requirements
2. `mockup.png`
3. Existing local assets
4. Existing architecture
5. Accessibility
6. Performance
7. Maintainability
8. Optional visual improvements

Do not sacrifice 1–4 for personal design preferences.

---

# 22. CURRENT NEXT PHASE

The project is no longer in the "build from scratch" phase.

It is now in:

**review → refinement → feature development**

Potential next tasks include:

* visual refinement against mockup
* typography tuning
* spacing adjustment
* mobile polish
* blog improvements
* real booking integration
* CMS migration
* SEO refinement
* deployment

Always identify which phase a requested change belongs to before modifying architecture.
