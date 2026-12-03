**Language / Idioma:** [🇪🇸 Español](README.md) | [🇺🇸 English](README.en.md)

# Portfolio — Static Website with Astro

Minimal high-contrast portfolio built as a static site with **Astro 7** and **Tailwind CSS 4** (`@tailwindcss/vite`). No client-side UI framework, no SSR. Optimized for **Vercel** and fully editable through `.astro` files and a single centralized dictionary.

> Repository: `seej-b/portfolio` · Main branch: `main` · Build: `npm run build` → `dist/`

## Features

- **Static architecture:** Adapter-free Astro, 100% pre-rendered HTML and Vite-compiled Tailwind CSS.
- **Live ES / EN language switch:** Single dictionary at `src/i18n/translations.ts` + `ES | EN` toggle in the header. Instant client-side switch (no reload, no duplicated routes): persists to `localStorage`, updates `document.title`, `html[lang]` and every node with `data-i18n` / `data-i18n-placeholder`.
- **Project filtering:** `All / Full-Stack / IT Infrastructure` filter in the featured section, vanilla JS via `data-filter` / `data-category` (no dependencies).
- **High-contrast dark mode:** Palette `#09090b` base, `#18181b` cards, `#27272a` borders, accent `#38bdf8` and success `#10b981`. Typography `Inter` + `JetBrains Mono`.
- **Responsive & accessible:** `max-w-[1120px]` layout, `backdrop-blur` header, anchor navigation with `IntersectionObserver` and `focus-visible` at `#38bdf8`.

## Structure

```
portfolio/
├─ public/
│  ├─ cv/CV_Keduin_Sebastian_Jimenez_Bravo.pdf   # served at /cv/...
│  ├─ projects/*.svg                            # placeholders — replace with real .webp/.png
│  └─ favicon.svg
├─ src/
│  ├─ components/
│  │  ├─ Header.astro        # nav + ES|EN toggle
│  │  ├─ Hero.astro          # minimal single-column hero
│  │  ├─ Projects.astro      # 4 cards with filters
│  │  ├─ OtherProjects.astro # compact 4-card grid
│  │  ├─ Stack.astro         # 3 columns Frontend / Backend / Infra
│  │  ├─ Contact.astro       # mailto form + info
│  │  └─ Footer.astro
│  ├─ data/site.ts           # central URLs (LinkedIn, GitHub) — edit here
│  ├─ i18n/translations.ts   # ES/EN dictionary — single source of copy
│  ├─ layouts/Layout.astro   # <head>, fonts, i18n script, copy-email, filters
│  ├─ pages/index.astro      # composition
│  └─ styles/global.css      # @import tailwind + tokens
├─ astro.config.mjs          # vite.plugins = [tailwindcss()]
└─ package.json
```

## Local development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # verify 0 errors
npm run preview  # serve dist/
```

Requires `node >= 22.23.4`. `astro dev` may run in background as described in `AGENTS.md`.

## Updating content

### Copy (ES / EN)

Edit **only** `src/i18n/translations.ts`. All sections read from it via `data-i18n="path.key"` and `data-i18n-placeholder`. The browser tab `title` and `metaDescription` also come from the dictionary and update when the language is toggled.

### Central links

Edit `src/data/site.ts`:

```ts
export const site = {
  linkedin: "https://www.linkedin.com/in/...", // reflected in Hero and anywhere imported
  github: "https://github.com/seej-b",
  email: "...",
}
```

### Resume (PDF)

Replace `public/cv/CV_Keduin_Sebastian_Jimenez_Bravo.pdf` keeping the same filename. The `Download CV` button points to `/cv/CV_Keduin_Sebastian_Jimenez_Bravo.pdf`.

### Project screenshots

Replace placeholders `public/projects/{ricombos,checkportal,goportal,officemanager}.svg` with real images (recommended `~1600×920` `.webp` <300KB) and update the `src` in `src/components/Projects.astro`. Keep descriptive `alt` attributes.

## Deployment

Vercel auto-detects Astro:

- **Framework Preset:** Astro
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

Every push to `main` redeploys. No SSR adapter is needed; add `@astrojs/vercel` for dynamic endpoints.

## Stack

Astro 7 · Tailwind CSS 4 · TypeScript · Inter + JetBrains Mono · Vercel
