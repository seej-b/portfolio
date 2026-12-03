**Idioma / Language:** [🇪🇸 Español](README.md) | [🇺🇸 English](README.en.md)

# Portfolio — Sitio web estático con Astro

Portafolio web minimalista de alto contraste, construido como sitio estático con **Astro 7** y **Tailwind CSS 4** (`@tailwindcss/vite`). Sin frameworks UI en el cliente, sin SSR. Optimizado para despliegue en **Vercel** y versionado con contenido 100% editable desde archivos `.astro` y un diccionario centralizado.

> Repositorio: `seej-b/portfolio` · Branch principal: `main` · Build: `npm run build` → `dist/`

## Características

- **Arquitectura estática:** Astro sin adaptador, HTML 100% pre-renderizado, CSS de Tailwind compilado vía Vite.
- **Selector bilingüe ES / EN en vivo:** Diccionario único en `src/i18n/translations.ts` + toggle `ES | EN` en el header. Cambio instantáneo en el cliente (sin recargar ni duplicar rutas): persiste en `localStorage`, actualiza `document.title`, `html[lang]` y todos los nodos con `data-i18n` / `data-i18n-placeholder`.
- **Filtrado de proyectos:** Filtro `Todos / Full-Stack / Infraestructura IT` en la sección destacada, implementado con JS vanilla y atributos `data-filter` / `data-category` (sin dependencias).
- **Modo oscuro de alto contraste:** Paleta `##09090b` base, `#18181b` tarjetas, `#27272a` bordes, acento `#38bdf8` y estado `#10b981`. Tipografía `Inter` + `JetBrains Mono`.
- **Responsive y accesible:** Layout `max-w-[1120px]`, header con `backdrop-blur`, navegación por anclas con `IntersectionObserver` y `focus-visible` en `#38bdf8`.

## Estructura

```
portfolio/
├─ public/
│  ├─ cv/CV_Keduin_Sebastian_Jimenez_Bravo.pdf   # se sirve en /cv/...
│  ├─ projects/*.svg                            # placeholders — reemplazar con .webp/.png reales
│  └─ favicon.svg
├─ src/
│  ├─ components/
│  │  ├─ Header.astro        # nav + toggle ES|EN
│  │  ├─ Hero.astro          # hero minimalista single-column
│  │  ├─ Projects.astro      # 4 tarjetas con filtros
│  │  ├─ OtherProjects.astro # grid compacto 4 tarjetas
│  │  ├─ Stack.astro         # 3 columnas Frontend / Backend / Infra
│  │  ├─ Contact.astro       # formulario mailto + info
│  │  └─ Footer.astro
│  ├─ data/site.ts           # URLs centrales (LinkedIn, GitHub) — editar aquí
│  ├─ i18n/translations.ts   # diccionario ES/EN — única fuente de textos
│  ├─ layouts/Layout.astro   # <head>, fonts, script i18n, copy-email, filtros
│  ├─ pages/index.astro      # composición
│  └─ styles/global.css      # @import tailwind + tokens
├─ astro.config.mjs          # vite.plugins = [tailwindcss()]
└─ package.json
```

## Desarrollo local

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # verifica 0 errores
npm run preview  # sirve dist/
```

Requiere `node >= 22.23.4`. El script `astro dev` puede correrse en background según `AGENTS.md`.

## Actualizar contenido

### Textos (ES / EN)

Edita **solo** `src/i18n/translations.ts`. Todas las secciones leen de ahí vía `data-i18n="ruta.clave"` y `data-i18n-placeholder`. El título del navegador (`title`) y `metaDescription` también provienen del diccionario y cambian al alternar idioma.

### Enlaces centrales

Edita `src/data/site.ts`:

```ts
export const site = {
  linkedin: "https://www.linkedin.com/in/...", // se refleja en Hero y donde se importe
  github: "https://github.com/seej-b",
  email: "...",
}
```

### Hoja de vida (PDF)

Reemplaza `public/cv/CV_Keduin_Sebastian_Jimenez_Bravo.pdf` manteniendo el mismo nombre. El botón `Descargar CV` apunta a `/cv/CV_Keduin_Sebastian_Jimenez_Bravo.pdf`.

### Capturas de proyectos

Reemplaza los placeholders `public/projects/{ricombos,checkportal,goportal,officemanager}.svg` con imágenes reales (recomendado `~1600×920` `.webp` <300KB) y actualiza el `src` en `src/components/Projects.astro`. Mantén `alt` descriptivo.

## Despliegue

Vercel detecta Astro automáticamente:

- **Framework Preset:** Astro
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

Cada push a `main` redespliega. No requiere adaptador SSR; para endpoints dinámicos añadir `@astrojs/vercel`.

## Stack

Astro 7 · Tailwind CSS 4 · TypeScript · Inter + JetBrains Mono · Vercel
