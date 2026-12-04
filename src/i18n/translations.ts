import { site } from "../data/site";

export type Lang = "es" | "en";

export const translations = {
  es: {
    title: "Portafolio",
    metaDescription:
      "Portafolio de Sebastián Jiménez, plataformas web en producción, sistemas POS y herramientas de infraestructura IT. Astro y Tailwind.",
    header: {
      subtitle: "Full-Stack Junior · Soporte IT",
    },
    nav: {
      home: "Inicio",
      projects: "Proyectos",
      stack: "Stack",
      contact: "Contacto",
      cta: "Hablemos",
    },
    hero: {
      eyebrow: "Sebastián Jiménez · Medellín, Colombia",
      title: "Desarrollador Full-Stack Junior & Soporte IT",
      description:
        "Plataformas web en producción, sistemas POS y herramientas de infraestructura IT construidas con foco en rendimiento y operación real.",
      viewProjects: "Ver proyectos",
      downloadCV: "Descargar CV",
      github: "GitHub",
      linkedin: "LinkedIn",
      copyEmail: "Copiar correo",
      copied: "Copiado",
      email: site.email,
    },
    featured: {
      eyebrow: "01. PROYECTOS DESTACADOS",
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
        title: "Ricombos: E-Commerce, POS y agente de impresión térmica",
        description:
          "Plataforma integral de comercio electrónico y punto de venta en producción en ricombos.com. Conecta el catálogo web y el carrito de clientes en tiempo real con los paneles operativos de caja, cocina y domicilios, e incluye un agente local en Windows que automatiza la impresión térmica de comandas.",
        badgeLive: "EN PRODUCCIÓN",
        badgeCat: "E-COMMERCE · POS",
        stack: ["Next.js", "TypeScript", "Node.js", "Supabase", "PostgreSQL"],
        visit: "Visitar Sitio",
        meta: "NEXT.JS · ESC/POS",
      },
      checkportal: {
        title: "CheckPortal: suite de diagnóstico de periféricos IT",
        description:
          "Suite web de diagnóstico de periféricos IT para mesas de ayuda y soporte técnico. Permite evaluar en tiempo real el funcionamiento de diademas, micrófonos, matriz de teclas y botones de ratón desde el navegador, generando registros auditables del estado de cada dispositivo.",
        badgeCat: "DIAGNÓSTICO IT",
        badgeTool: "TOOLING",
        badgeLive: "LIVE DEMO",
        stack: ["React", "TypeScript", "Express", "SQLite", "Docker"],
        demo: "Demo en Vivo",
        code: "Código",
      },
      goportal: {
        title: "GoPortal: portal centralizado de accesos por rol",
        description:
          "Portal centralizado de accesos corporativos segmentado por rol de red. Diseñado para integrarse con Active Directory, políticas de grupo GPO y Nginx como proxy inverso para más de 100 usuarios concurrentes, restringiendo cada perfil exclusivamente a sus herramientas asignadas.",
        badgeSso: "INFRA · SSO",
        badgeEnt: "ENTERPRISE",
        stack: ["Node.js", "Express", "SQLite", "Nginx", "Docker"],
        demo: "Demo en Vivo",
        code: "Código",
      },
      officemanager: {
        title: "OfficeManager: gestión visual de puestos e inventario",
        description:
          "Sistema de gestión visual de puestos de trabajo e inventario tecnológico. Permite mapear la distribución física de estaciones, asignar equipos por puesto y consultar en tiempo real la disponibilidad y estado operativo de cada área.",
        badge: "ARQUITECTURA / CASO TÉCNICO",
        stack: ["React", "Node.js", "PostgreSQL", "Arquitectura"],
        viewArchitecture: "Ver arquitectura",
        modalTitle: "OfficeManager: arquitectura del sistema",
        modalDescription:
          "Sistema interno para visualizar y operar la distribución física de una sede. Centraliza la gestión de puestos, inventario y disponibilidad por área en una sola interfaz.",
        modalModules: [
          "Mapa interactivo de puestos con estados en tiempo real y asignación por colaborador.",
          "Control de inventario tecnológico asociado a cada puesto y trazabilidad de equipos.",
          "Roles de consulta para administración, soporte y operación según permisos.",
        ],
        modalStackLabel: "Stack",
        modalClose: "Cerrar",
      },
    },
    other: {
      eyebrow: "02. OTROS PROYECTOS Y TRAYECTORIA",
      purpleink: {
        badge: "2024 · COMERCIAL",
        title: "Purpleink Tattoo",
        description:
          "Sitio comercial en producción desplegado en Vercel con Astro. Desarrollado para un estudio de tatuajes con enfoque visual y performance.",
        tags: ["Astro", "Vercel"],
        footer: "DESPLEGADO · ASTRO",
        visit: "Visitar sitio",
      },
      antioquia: {
        badge: "LANDING · TURÍSTICA",
        title: "Antioquia Infinita",
        description:
          "Landing page estática creada como muestra de diseño web y maquetación responsiva. No es un proyecto comercial. Útil como referencia para promocionar servicios, eventos o productos con diseño limpio y contenido adaptable.",
        tags: ["Netlify", "Responsive"],
        visit: "Visitar",
      },
      infinity: {
        badge: "LANDING · WEB",
        title: "Infinity Play",
        description:
          "Landing page estática creada como muestra de diseño web y maquetación responsiva. No es un proyecto comercial. Sirve como referencia para promocionar servicios, eventos o productos en internet con foco en conversión.",
        tags: ["Netlify", "Landing"],
        visit: "Visitar",
      },
      libroverso: {
        badge: "2023 · 2024 · ACADÉMICO",
        pill: "2.° PUESTO",
        title: "Libroverso",
        description:
          "Proyecto de grado de Media Técnica. Plataforma en PHP y MySQL para gestión y promoción de lectura. Ganador del segundo puesto en muestra técnica institucional.",
        tags: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL", "XAMPP"],
        footer: "FICHA INFORMATIVA, SIN ENLACE",
        viewDetails: "Ver detalles",
        modalTitle: "LibroVerso: detalles técnicos",
        modalClose: "Cerrar",
        modalContextLabel: "Contexto",
        modalContextText:
          "Sistema web desarrollado en 2024 para automatizar la gestión y préstamo bibliográfico en la Institución Educativa San Antonio de Prado, sede Carlos Betancur, ganador del segundo puesto en la muestra técnica institucional.",
        modalRolesLabel: "Arquitectura de roles",
        modalRolesText:
          "Cinco perfiles con permisos diferenciados para Administrador, Bibliotecario principal, Bibliotecarios de sedes alternas, Auxiliar Administrativo (control de paz y salvos) y Estudiantes o Docentes (reservas remotas, préstamos a 20 días y repositorio digital en PDF).",
        modalDbLabel: "Base de datos y validación",
        modalDbText:
          "Modelo relacional en MySQL estructurado en tablas de usuarios, libros y préstamos con trazabilidad de estado físico y validación en red local institucional mediante pruebas piloto reales.",
        modalStackLabel: "Tecnologías",
      },
    },
    stack: {
      eyebrow: "03. STACK TÉCNICO",
      title: "Tecnologías que uso",
      titleAccent: "a diario.",
      description:
        "Stack real, sin relleno. Organizado por capas, del navegador a la infraestructura y la automatización.",
      frontend: {
        title: "Frontend",
        subtitle: "INTERFACES Y EXPERIENCIA",
      },
      backend: {
        title: "Backend y Bases de Datos",
        subtitle: "LÓGICA Y DATOS",
      },
      infra: {
        title: "Infraestructura y Soporte IT",
        subtitle: "SISTEMAS Y REDES",
      },
      automation: {
        title: "Automatización y Herramientas",
        subtitle: "GESTIÓN Y AUTOMATIZACIÓN",
      },
    },
    contact: {
      eyebrow: "04. CONTACTO",
      title1: "Hablemos de tu",
      title2: "próximo proyecto.",
      description:
        "¿Tienes una idea o necesitas automatizar una operación? Conversemos y veamos cómo llevarla a producción.",
      locationLabel: "UBICACIÓN",
      location: "Medellín, Colombia",
      emailLabel: "CORREO",
      copy: "Copiar",
      copied: "Copiado",
      sendEmail: "Enviar correo",
      whatsapp: "WhatsApp",
      linkedin: "LinkedIn",
      github: "GitHub",
      cv: "Descargar CV",
      response: "RESPUESTA EN MENOS DE 24H",
    },
    footer: {
      location: "Medellín, Colombia",
      github: "GitHub",
      linkedin: "LinkedIn",
      email: "Correo",
    },
  },
  en: {
    title: "Portfolio",
    metaDescription:
      "Portfolio by Sebastián Jiménez, production web platforms, POS systems and IT infrastructure tooling. Built with Astro and Tailwind.",
    header: {
      subtitle: "Junior Full-Stack · IT Support",
    },
    nav: {
      home: "Home",
      projects: "Projects",
      stack: "Stack",
      contact: "Contact",
      cta: "Let's talk",
    },
    hero: {
      eyebrow: "Sebastián Jiménez · Medellín, Colombia",
      title: "Junior Full-Stack Developer & IT Support",
      description:
        "Production web platforms, POS systems and IT infrastructure tooling built with focus on performance and real operations.",
      viewProjects: "View projects",
      downloadCV: "Download CV",
      github: "GitHub",
      linkedin: "LinkedIn",
      copyEmail: "Copy email",
      copied: "Copied",
      email: site.email,
    },
    featured: {
      eyebrow: "01. FEATURED PROJECTS",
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
        title: "Ricombos: E-Commerce, POS and Thermal Print Agent",
        description:
          "Comprehensive e-commerce and POS platform live at ricombos.com. It connects the web catalog and customer cart in real time with operational panels for cashier, kitchen and delivery, and includes a local Windows agent that automates thermal printing of orders.",
        badgeLive: "IN PRODUCTION",
        badgeCat: "E-COMMERCE · POS",
        stack: ["Next.js", "TypeScript", "Node.js", "Supabase", "PostgreSQL"],
        visit: "Visit Site",
        meta: "NEXT.JS · ESC/POS",
      },
      checkportal: {
        title: "CheckPortal: IT Peripherals Diagnostics Suite",
        description:
          "Web based diagnostics suite for help desks and IT support. It evaluates in real time headsets, microphones, keyboard matrix and mouse buttons directly in the browser, generating auditable records of each device status.",
        badgeCat: "IT DIAGNOSTICS",
        badgeTool: "TOOLING",
        badgeLive: "LIVE DEMO",
        stack: ["React", "TypeScript", "Express", "SQLite", "Docker"],
        demo: "Live Demo",
        code: "Code",
      },
      goportal: {
        title: "GoPortal: Role Based Access Portal",
        description:
          "Centralized access portal segmented by network role. Designed to integrate with Active Directory, Group Policy GPO and Nginx as reverse proxy for more than 100 concurrent users, restricting each profile exclusively to its assigned tools.",
        badgeSso: "INFRA · SSO",
        badgeEnt: "ENTERPRISE",
        stack: ["Node.js", "Express", "SQLite", "Nginx", "Docker"],
        demo: "Live Demo",
        code: "Code",
      },
      officemanager: {
        title: "OfficeManager: Visual Workspace and Inventory Management",
        description:
          "Visual management system for workstations and IT inventory. It lets you map the physical layout of stations, assign equipment per seat and check in real time the availability and operational status of each area.",
        badge: "ARCHITECTURE / CASE STUDY",
        stack: ["React", "Node.js", "PostgreSQL", "Architecture"],
        viewArchitecture: "View architecture",
        modalTitle: "OfficeManager: system architecture",
        modalDescription:
          "Internal system to visualize and operate the physical layout of a site. It centralizes seat, inventory and availability management by area in a single interface.",
        modalModules: [
          "Interactive seat map with real time status and assignment per collaborator.",
          "IT inventory control linked to each seat and equipment traceability.",
          "Query roles for administration, support and operations by permissions.",
        ],
        modalStackLabel: "Stack",
        modalClose: "Close",
      },
    },
    other: {
      eyebrow: "02. OTHER PROJECTS AND TRACK RECORD",
      purpleink: {
        badge: "2024 · COMMERCIAL",
        title: "Purpleink Tattoo",
        description:
          "Commercial site live and deployed on Vercel with Astro. Built for a tattoo studio with visual focus and performance.",
        tags: ["Astro", "Vercel"],
        footer: "DEPLOYED · ASTRO",
        visit: "Visit site",
      },
      antioquia: {
        badge: "LANDING · TRAVEL",
        title: "Antioquia Infinita",
        description:
          "Static landing page created as a web design and responsive layout sample. Not a commercial project. Useful as reference to promote services, events or products with clean design and adaptable content.",
        tags: ["Netlify", "Responsive"],
        visit: "Visit",
      },
      infinity: {
        badge: "LANDING · WEB",
        title: "Infinity Play",
        description:
          "Static landing page created as a web design and responsive layout sample. Not a commercial project. Useful as reference to promote services, events or products online with focus on conversion.",
        tags: ["Netlify", "Landing"],
        visit: "Visit",
      },
      libroverso: {
        badge: "2023 · 2024 · ACADEMIC",
        pill: "2ND PLACE",
        title: "Libroverso",
        description:
          "High school capstone project. Platform built with PHP and MySQL for reading management and promotion. Awarded second place in institutional tech showcase.",
        tags: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL", "XAMPP"],
        footer: "INFO CARD, NO LINK",
        viewDetails: "View details",
        modalTitle: "LibroVerso: technical details",
        modalClose: "Close",
        modalContextLabel: "Context",
        modalContextText:
          "Web system developed in 2024 to automate bibliographic management and lending at Institución Educativa San Antonio de Prado, Carlos Betancur campus, awarded second place in the institutional tech showcase.",
        modalRolesLabel: "Role architecture",
        modalRolesText:
          "Five profiles with differentiated permissions for Administrator, Main Librarian, Librarians of alternate campuses, Administrative Assistant (clearance control) and Students or Teachers (remote reservations, 20 day loans and digital repository in PDF).",
        modalDbLabel: "Database and validation",
        modalDbText:
          "Relational model in MySQL structured in users, books and loans tables with physical status traceability and validation on institutional local network through real pilot tests.",
        modalStackLabel: "Technologies",
      },
    },
    stack: {
      eyebrow: "03. TECH STACK",
      title: "Technologies I use",
      titleAccent: "daily.",
      description:
        "Real stack, no filler. Organized by layers, from browser to infrastructure and automation.",
      frontend: {
        title: "Frontend",
        subtitle: "INTERFACES AND EXPERIENCE",
      },
      backend: {
        title: "Backend and Databases",
        subtitle: "LOGIC AND DATA",
      },
      infra: {
        title: "Infrastructure and IT Support",
        subtitle: "SYSTEMS AND NETWORKING",
      },
      automation: {
        title: "Automation and Tools",
        subtitle: "MANAGEMENT AND AUTOMATION",
      },
    },
    contact: {
      eyebrow: "04. CONTACT",
      title1: "Let's talk about your",
      title2: "next project.",
      description:
        "Have an idea or need to automate an operation? Let's talk and see how to ship it to production.",
      locationLabel: "LOCATION",
      location: "Medellín, Colombia",
      emailLabel: "EMAIL",
      copy: "Copy",
      copied: "Copied",
      sendEmail: "Send email",
      whatsapp: "WhatsApp",
      linkedin: "LinkedIn",
      github: "GitHub",
      cv: "Download CV",
      response: "RESPONSE WITHIN 24H",
    },
    footer: {
      location: "Medellín, Colombia",
      github: "GitHub",
      linkedin: "LinkedIn",
      email: "Email",
    },
  },
} as const;
