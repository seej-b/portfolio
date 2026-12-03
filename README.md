# Portafolio — Sebastián Jiménez

> **Keduin Sebastián Jiménez Bravo** · Desarrollador Full-Stack Junior & Soporte IT  
> Medellín / Itagüí, Colombia · Estudiante 5.° semestre Tecnología en Desarrollo de Software — I.U. Pascual Bravo (virtual, disponibilidad completa)

Portafolio personal minimalista dark, construido con **Astro 7** + **Tailwind CSS 4** (@tailwindcss/vite). Listo para desplegar en **Vercel** y versionado en `https://github.com/seej-b/portfolio`.

---

## ✨ Stack del portafolio

- **Framework:** [Astro](https://astro.build) 7.x (minimal template, sin framework UI — 100% `.astro` estático)
- **Estilos:** [Tailwind CSS 4](https://tailwindcss.com) vía `@tailwindcss/vite`
- **Tipografía:** [Inter](https://fonts.google.com/specimen/Inter) + [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) (Google Fonts)
- **Despliegue:** Vercel (adaptador estático, sin SSR)
- **Paleta:** `#09090b` base · `#18181b` tarjetas · `#27272a` bordes · `#38bdf8` acento · `#10b981` estado

## 📁 Estructura

```
portfolio/
├─ public/
│  ├─ cv/
│  │  └─ CV_Keduin_Sebastian_Jimenez_Bravo.pdf   # ← reemplaza con tu PDF real
│  ├─ projects/
│  │  ├─ ricombos.svg          # placeholders — reemplaza con captura .png/.webp
│  │  ├─ checkportal.svg
│  │  ├─ goportal.svg
│  │  └─ officemanager.svg
│  └─ favicon.svg
├─ src/
│  ├─ components/
│  │  ├─ Header.astro          # nav fija (Inicio, Proyectos, Stack, Contacto)
│  │  ├─ Hero.astro            # presentación + badge disponibilidad + CTAs
│  │  ├─ Projects.astro        # 4 tarjetas destacadas con filtro
│  │  ├─ OtherProjects.astro   # grid compacto 4 proyectos
│  │  ├─ Stack.astro           # 3 columnas (Frontend / Backend / Infra)
│  │  ├─ Contact.astro         # tarjeta contacto + form mailto
│  │  └─ Footer.astro
│  ├─ layouts/
│  │  └─ Layout.astro          # <head>, fonts, SEO, scripts globales
│  ├─ pages/
│  │  └─ index.astro           # composición de secciones
│  └─ styles/
│     └─ global.css            # @import tailwind + tokens + resets
├─ astro.config.mjs           # vite.plugins = [tailwindcss()]
└─ package.json
```

## 🚀 Desarrollo local

```bash
# Requisitos: Node >= 22.23.4
npm install
npm run dev        # http://localhost:4321
npm run build      # verifica 0 errores
npm run preview    # previsualiza dist/
```

> En este repo el script `astro dev` se recomienda en background (`astro dev --background`). Usa `astro dev stop` / `status` / `logs` para gestionarlo.

## 🔧 Cómo actualizar contenido

### Hoja de vida (PDF)

1. Exporta tu CV como PDF.
2. Sobrescribe `public/cv/CV_Keduin_Sebastian_Jimenez_Bravo.pdf` manteniendo el mismo nombre (el botón "Descargar CV" apunta a esa ruta).
3. Haz `npm run build` para verificar que el link no se rompa.

### Proyectos destacados

Edita `src/components/Projects.astro`:

- Cada tarjeta es un `<article data-category="...">`. Categorías válidas: `fullstack`, `infra` (o ambas: `infra fullstack`).
- Stack: ajusta los `<span>` con clase `rounded-full border border-zinc-800 ...`.
- Enlaces: `href` de "Visitar Sitio" / "Demo en Vivo" / "Código".
- Imagen: reemplaza `src="/projects/ricombos.svg"` por `/projects/ricombos.webp` (o .png) y coloca el archivo en `public/projects/`.

**Placeholders actuales:** son SVG técnicos limpios (no screenshots). Cuando tengas capturas reales, guárdalas como `public/projects/nombre.webp` (recomendado 1600×920, <300KB) y cambia el `src` en el componente. Mantén el `alt` descriptivo.

### Otros proyectos

Edita `src/components/OtherProjects.astro` — 4 tarjetas en grid. Cada una con badge, descripción y enlaces opcionales.

### Stack técnico

Edita `src/components/Stack.astro` — 3 columnas. Para agregar/quitar una tecnología, duplica/elimina un `<span class="rounded-full border border-zinc-800 ...">`.

### Datos de contacto

Busca y reemplaza en todo el proyecto:

- `sebastianjimenezsadep@gmail.com`
- `+57 3508596964` / `https://wa.me/573508596964`
- `https://github.com/seej-b`

Los botones "Copiar correo" usan el atributo `data-copy-email` — cambian a "Copiado" vía `navigator.clipboard`.

## 🌐 Despliegue en Vercel

1. Sube el repo a `https://github.com/seej-b/portfolio.git` (rama `main`).
2. En [vercel.com/new](https://vercel.com/new) importa el repo.
3. Configuración por defecto (Astro detectado):
   - **Framework Preset:** Astro
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
4. Deploy. Cada push a `main` redespliega automáticamente.

No se requiere adaptador SSR — el sitio es estático. Si añades endpoints dinámicos, instala `@astrojs/vercel`.

## 📝 Notas de diseño

- Dark minimalista de alto contraste, sin sombras suaves genéricas — bordes sutiles `border-zinc-800`.
- Tipografía `Inter` para lectura, `JetBrains Mono` para etiquetas técnicas y métricas.
- Navegación superior fija con `backdrop-blur` y sección activa por `IntersectionObserver`.
- Filtro de proyectos ("Todos / Full-Stack / Infraestructura IT") es JS vanilla sin dependencias.
- Accesibilidad: `focus-visible` en acento `#38bdf8`, contraste AA, `prefers-reduced-motion` respetado (solo `scroll-behavior`).

---

**Autor:** Keduin Sebastián Jiménez Bravo — [GitHub @seej-b](https://github.com/seej-b) · [sebastianjimenezsadep@gmail.com](mailto:sebastianjimenezsadep@gmail.com)
