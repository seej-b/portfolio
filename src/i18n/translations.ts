import { site } from "../data/site";

export type Lang = "es" | "en";

export const translations = {
  es: {
    title: "Portafolio",
    metaDescription:
      "Portafolio de Sebastián Jiménez — plataformas web en producción, sistemas POS y herramientas de infraestructura IT. Astro + Tailwind.",
    nav: {
      home: "Inicio",
      projects: "Proyectos",
      stack: "Stack",
      contact: "Contacto",
      cta: "Hablemos",
    },
    hero: {
      eyebrow: "Sebastián Jiménez · Medellín, Colombia",
      title: "Desarrollador Full-Stack & Soporte IT",
      description:
        "Plataformas web en producción, sistemas POS y herramientas de infraestructura IT — construidas con foco en rendimiento y operación real.",
      viewProjects: "Ver proyectos",
      downloadCV: "Descargar CV",
      github: "GitHub",
      linkedin: "LinkedIn",
      copyEmail: "Copiar correo",
      copied: "Copiado",
      email: site.email,
    },
    featured: {
      eyebrow: "01 — PROYECTOS DESTACADOS",
      title: "Construyo productos que",
      titleAccent: "ya están en producción.",
      filters: {
        all: "Todos",
        fullstack: "Full-Stack",
        infra: "Infraestructura IT",
      },
    },
    projects: {
      ricombos: {
        title: "Ricombos — E-Commerce, POS & Agente de Impresión Térmica",
        description:
          "Plataforma completa en producción en ricombos.com con paneles por rol, carrito, POS y agente local ESC/POS en Windows para impresión térmica directa.",
        badgeLive: "EN PRODUCCIÓN",
        badgeCat: "E-COMMERCE · POS",
        stack: ["Next.js", "TypeScript", "Node.js", "Supabase", "PostgreSQL"],
        visit: "Visitar Sitio",
        meta: "NEXT.JS · ESC/POS",
      },
      checkportal: {
        title: "CheckPortal — Suite de Diagnóstico de Periféricos IT",
        description:
          "Pruebas en navegador de diademas/micrófono, matriz de teclado y ratón. Diseñado para mesas de ayuda y soporte IT con reportes inmediatos.",
        badgeCat: "DIAGNÓSTICO IT",
        badgeTool: "TOOLING",
        badgeLive: "LIVE DEMO",
        stack: ["React", "TypeScript", "Express", "SQLite", "Docker"],
        demo: "Demo en Vivo",
        code: "Código",
      },
      goportal: {
        title: "GoPortal — Launcher Multiportal por Rol",
        description:
          "Acceso centralizado diseñado para Active Directory, GPO y Nginx como reverse proxy. Unifica portales internos con control por rol.",
        badgeSso: "INFRA · SSO",
        badgeEnt: "ENTERPRISE",
        stack: ["Node.js", "Express", "SQLite", "Nginx", "Docker"],
        demo: "Demo en Vivo",
        code: "Código",
      },
      officemanager: {
        title: "OfficeManager — Gestión Visual de Puestos e Inventario",
        description:
          "Mapa interactivo de estaciones de trabajo y activos IT. Control visual de asignación de puestos, inventario y estado operativo por área.",
        badge: "ARQUITECTURA / CASO TÉCNICO",
        stack: ["React", "Node.js", "PostgreSQL", "Arquitectura"],
        noDemo: "Caso técnico — sin demo pública",
      },
    },
    other: {
      eyebrow: "02 — OTROS PROYECTOS & TRAYECTORIA",
      purpleink: {
        badge: "2024 · COMERCIAL",
        title: "Purpleink Tattoo",
        description:
          "Estudio de tatuajes — sitio comercial desplegado en Vercel con Astro. Enfoque visual y performance.",
        tags: ["Astro", "Vercel"],
        footer: "DESPLEGADO · ASTRO",
      },
      antioquia: {
        badge: "LANDING · TURÍSTICA",
        title: "Antioquia Infinita",
        description:
          "Landing turística responsiva para promoción regional. Diseño limpio y contenido dinámico.",
        tags: ["Netlify", "Responsive"],
        visit: "Visitar",
      },
      infinity: {
        badge: "LANDING · WEB",
        title: "Infinity Play",
        description:
          "Landing web moderna con foco en conversión y animaciones sutiles. Desplegada en Netlify.",
        tags: ["Netlify", "Landing"],
        visit: "Visitar",
      },
      libroverso: {
        badge: "2023 — 2024 · ACADÉMICO",
        pill: "2.° PUESTO",
        title: "Libroverso",
        description:
          "Proyecto de grado de Media Técnica — plataforma en PHP / MySQL para gestión y promoción de lectura. Ganador del 2.° puesto en muestra técnica institucional.",
        tags: ["PHP", "MySQL", "Ganador"],
        footer: "FICHA INFORMATIVA · SIN ENLACE",
      },
    },
    stack: {
      eyebrow: "03 — STACK TÉCNICO",
      title: "Tecnologías que uso",
      titleAccent: "a diario.",
      description:
        "Stack real, sin relleno. Organizado por capas — del navegador a la infraestructura.",
      frontend: {
        title: "Frontend",
        subtitle: "INTERFACES & EXPERIENCIA",
        focus: "Foco: SSR/SSG, accesibilidad, responsive mobile-first y performance.",
      },
      backend: {
        title: "Backend & Bases de Datos",
        subtitle: "LÓGICA & DATOS",
        focus: "Foco: APIs REST, auth por rol, modelos relacionales y ESC/POS.",
      },
      infra: {
        title: "Infraestructura, DevOps & Soporte IT",
        subtitle: "SISTEMAS & REDES",
        focus: "Foco: despliegues, reverse proxy, diagnóstico de periféricos y mesa de ayuda.",
      },
    },
    contact: {
      eyebrow: "04 — CONTACTO",
      title1: "Hablemos de tu",
      title2: "próximo proyecto.",
      description:
        "¿Tienes una idea o necesitas automatizar una operación? Cuéntame y vemos cómo llevarla a producción.",
      emailLabel: "CORREO",
      copy: "Copiar",
      copied: "Copiado",
      phoneLabel: "TEL / WHATSAPP",
      githubLabel: "GITHUB",
      sendEmail: "Enviar correo",
      whatsapp: "WhatsApp",
      cv: "CV PDF",
      availabilityTitle: "Respuesta rápida",
      bullets: [
        "Respuesta en menos de 24h",
        "Medellín / Itagüí — presencial o remoto",
        "Enfoque: desarrollo full-stack + soporte / infra IT",
      ],
      form: {
        nameLabel: "NOMBRE",
        namePlaceholder: "Tu nombre",
        subjectLabel: "ASUNTO",
        subjectPlaceholder: "Proyecto / Consulta",
        messageLabel: "MENSAJE",
        messagePlaceholder: "Cuéntame sobre tu proyecto...",
        send: "Enviar mensaje",
        hint: "Abre tu cliente de correo con el mensaje listo.",
        response: "RESPUESTA < 24H",
      },
    },
    footer: {
      builtWith: "Hecho con Astro + Tailwind",
      copyright: "· © 2026 · Medellín / Itagüí, Colombia",
    },
  },
  en: {
    title: "Portfolio",
    metaDescription:
      "Portfolio of Sebastián Jiménez — production web platforms, POS systems and IT infrastructure tooling. Built with Astro + Tailwind.",
    nav: {
      home: "Home",
      projects: "Projects",
      stack: "Stack",
      contact: "Contact",
      cta: "Let's talk",
    },
    hero: {
      eyebrow: "Sebastián Jiménez · Medellín, Colombia",
      title: "Full-Stack Developer & IT Support",
      description:
        "Production web platforms, POS systems and IT infrastructure tooling — built for performance and real-world operations.",
      viewProjects: "View projects",
      downloadCV: "Download CV",
      github: "GitHub",
      linkedin: "LinkedIn",
      copyEmail: "Copy email",
      copied: "Copied",
      email: site.email,
    },
    featured: {
      eyebrow: "01 — FEATURED PROJECTS",
      title: "I build products that",
      titleAccent: "are already in production.",
      filters: {
        all: "All",
        fullstack: "Full-Stack",
        infra: "IT Infrastructure",
      },
    },
    projects: {
      ricombos: {
        title: "Ricombos — E-Commerce, POS & Thermal Print Agent",
        description:
          "Full platform live at ricombos.com with role-based dashboards, cart, POS and a local Windows ESC/POS agent for direct thermal printing.",
        badgeLive: "IN PRODUCTION",
        badgeCat: "E-COMMERCE · POS",
        stack: ["Next.js", "TypeScript", "Node.js", "Supabase", "PostgreSQL"],
        visit: "Visit Site",
        meta: "NEXT.JS · ESC/POS",
      },
      checkportal: {
        title: "CheckPortal — IT Peripherals Diagnostics Suite",
        description:
          "In-browser headset/mic, keyboard matrix and mouse tests. Built for help desks and IT support with instant reports.",
        badgeCat: "IT DIAGNOSTICS",
        badgeTool: "TOOLING",
        badgeLive: "LIVE DEMO",
        stack: ["React", "TypeScript", "Express", "SQLite", "Docker"],
        demo: "Live Demo",
        code: "Code",
      },
      goportal: {
        title: "GoPortal — Role-Based Multi-Portal Launcher",
        description:
          "Centralized access designed for Active Directory, GPO and Nginx as reverse proxy. Unifies internal portals with role-based control.",
        badgeSso: "INFRA · SSO",
        badgeEnt: "ENTERPRISE",
        stack: ["Node.js", "Express", "SQLite", "Nginx", "Docker"],
        demo: "Live Demo",
        code: "Code",
      },
      officemanager: {
        title: "OfficeManager — Visual Workspace & Inventory Management",
        description:
          "Interactive map of workstations and IT assets. Visual control of seat assignment, inventory and operational status by area.",
        badge: "ARCHITECTURE / CASE STUDY",
        stack: ["React", "Node.js", "PostgreSQL", "Architecture"],
        noDemo: "Case study — no public demo",
      },
    },
    other: {
      eyebrow: "02 — OTHER PROJECTS & TRACK RECORD",
      purpleink: {
        badge: "2024 · COMMERCIAL",
        title: "Purpleink Tattoo",
        description:
          "Tattoo studio — commercial site deployed on Vercel with Astro. Visual focus and performance.",
        tags: ["Astro", "Vercel"],
        footer: "DEPLOYED · ASTRO",
      },
      antioquia: {
        badge: "LANDING · TRAVEL",
        title: "Antioquia Infinita",
        description:
          "Responsive travel landing for regional promotion. Clean design and dynamic content.",
        tags: ["Netlify", "Responsive"],
        visit: "Visit",
      },
      infinity: {
        badge: "LANDING · WEB",
        title: "Infinity Play",
        description:
          "Modern web landing focused on conversion and subtle animations. Deployed on Netlify.",
        tags: ["Netlify", "Landing"],
        visit: "Visit",
      },
      libroverso: {
        badge: "2023 — 2024 · ACADEMIC",
        pill: "2ND PLACE",
        title: "Libroverso",
        description:
          "High-school capstone — PHP / MySQL platform for reading management and promotion. Awarded 2nd place in institutional tech showcase.",
        tags: ["PHP", "MySQL", "Winner"],
        footer: "INFO CARD · NO LINK",
      },
    },
    stack: {
      eyebrow: "03 — TECH STACK",
      title: "Technologies I use",
      titleAccent: "daily.",
      description:
        "Real stack, no filler. Organized by layers — from browser to infrastructure.",
      frontend: {
        title: "Frontend",
        subtitle: "INTERFACES & EXPERIENCE",
        focus: "Focus: SSR/SSG, accessibility, responsive mobile-first and performance.",
      },
      backend: {
        title: "Backend & Databases",
        subtitle: "LOGIC & DATA",
        focus: "Focus: REST APIs, role-based auth, relational models and ESC/POS.",
      },
      infra: {
        title: "Infrastructure, DevOps & IT Support",
        subtitle: "SYSTEMS & NETWORKING",
        focus: "Focus: deployments, reverse proxy, peripherals diagnostics and help desk.",
      },
    },
    contact: {
      eyebrow: "04 — CONTACT",
      title1: "Let's talk about your",
      title2: "next project.",
      description:
        "Have an idea or need to automate an operation? Tell me about it and let's ship it to production.",
      emailLabel: "EMAIL",
      copy: "Copy",
      copied: "Copied",
      phoneLabel: "PHONE / WHATSAPP",
      githubLabel: "GITHUB",
      sendEmail: "Send email",
      whatsapp: "WhatsApp",
      cv: "CV PDF",
      availabilityTitle: "Fast response",
      bullets: [
        "Response within 24h",
        "Medellín / Itagüí — on-site or remote",
        "Focus: full-stack development + IT support / infra",
      ],
      form: {
        nameLabel: "NAME",
        namePlaceholder: "Your name",
        subjectLabel: "SUBJECT",
        subjectPlaceholder: "Project / Inquiry",
        messageLabel: "MESSAGE",
        messagePlaceholder: "Tell me about your project...",
        send: "Send message",
        hint: "Opens your email client with the message ready.",
        response: "RESPONSE < 24H",
      },
    },
    footer: {
      builtWith: "Built with Astro + Tailwind",
      copyright: "· © 2026 · Medellín / Itagüí, Colombia",
    },
  },
} as const;
