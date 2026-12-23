export const languages = {
  en: 'English',
  es: 'Español',
};

export const defaultLang = 'en';

export const ui = {
  en: {
    'lang.label': 'Language',
    'meta.title': 'Jonatan Eslava — Software Developer · .NET / React / SQL',
    'meta.description':
      'Software developer in Toluca, Mexico. C#/.NET 8 Web APIs, React with TypeScript, SQL Server and Power BI. Projects, experience and CV in English and Spanish.',
    'hero.availability': 'Software Developer · Toluca, MX',
    'hero.name': 'Jonatan Eslava',
    'hero.tagline.pre': 'From REST APIs to',
    'hero.tagline.highlight': 'Power BI dashboards',
    'hero.tagline.post': '— I work across the full data lifecycle.',
    'hero.cta.cv': 'Download CV',
    'hero.cv.other': 'Also available in Español',
    'about.label': 'About',
    'about.bio.pre':
      'Computer Systems Engineering graduate from Instituto Tecnológico de Toluca (2026). I spent a year as an ',
    'about.bio.italic1': 'intern',
    'about.bio.mid':
      " in Daimler Truck México's Digitalization area, on a project for Our People Team (HR), building React and .NET 8 applications — and the ",
    'about.bio.italic2': 'dashboards',
    'about.bio.post':
      ' that make sense of what those systems produce. Today I work with .NET as a Programmer Analyst Trainee at Cognizant.',
    'about.quote':
      'I enjoy the full stretch between capturing a data point and turning it into something someone can act on.',
    'about.details.location': 'Location',
    'about.details.locationValue': 'Toluca, MX',
    'about.details.role': 'Current role',
    'about.details.roleValue': 'Programmer Analyst Trainee',
    'about.details.focus': 'Focus',
    'about.details.focusValue': 'Full Stack + Mobile + BI',
    'about.details.graduation': 'Graduated',
    'about.details.graduationValue': '2026',
    'stack.label': 'Stack',
    'stack.frontend': 'Frontend',
    'stack.mobile': 'Mobile',
    'stack.backend': 'Backend',
    'stack.database': 'Database',
    'stack.bi': 'Data / BI',
    'stack.devops': 'DevOps',
    'stack.learning': 'Currently learning',

    'projects.label': 'Projects',
    'projects.category.work': 'Work',
    'projects.category.hackathon': 'Hackathon — 1st place',
    'projects.category.personal': 'Personal project',

    'projects.daimler.title': 'HR Systems Modernization',
    'projects.daimler.desc':
      "Migrated three HR modules — overtime, area-change requests, and performance evaluations (Impact Compass Navigator) — from ASP Classic to React and .NET 8 on Daimler Truck México's internal platform. Includes C# Web APIs, Entity Framework, SQL Server, and Power BI dashboards.",

    'projects.hackathon.title': 'Microentrepreneurs App',
    'projects.hackathon.desc':
      "React Native + Firebase app with AI voice recognition and usage analytics, built for Coppel's challenge at Genius Arena Hackathon.",

    'projects.homeserver.title': 'Homeserver & Logging System',
    'projects.homeserver.desc':
      'A personal homeserver with a modular logging architecture, built as a vehicle to learn Rust — module boundaries, lifetimes, and dependency rules.',

    'projects.subnetting.title': 'IPv4 Subnetting Calculator',
    'projects.subnetting.desc':
      'A vanilla HTML, CSS and JavaScript tool that calculates full subnetting tables from an IP address and host count — network ID, usable range, broadcast, mask, prefix, and wildcard.',

    'projects.technical-journal.title': 'Technical Journal',
    'projects.technical-journal.desc':
      'A documentation platform built with Next.js and MDX for publishing technical case studies. It features automatic table of contents generation, reading progress, responsive layouts, and multilingual support for documenting software engineering, infrastructure, and data projects.',

    'projects.job-tracker.title': 'Job Tracker',
    'projects.job-tracker.desc':
      'An Android app built with Flutter and Firebase (Google Auth, Firestore, Storage) to track job applications, the CV sent to each one and their key dates, using a feature-based architecture with BLoC. Tested with unit and widget tests, security-rules tests on the Firebase Emulator and E2E tests on an Android emulator; GitHub Actions CI runs static analysis, formatting, tests with coverage and rules tests.',

    'projects.ops-terminal.title': 'Ops Terminal',
    'projects.ops-terminal.desc':
      'A personal project tracker with a retro CRT-terminal look — tasks with status, priority and due date, plus daily work streaks per project. Built with SvelteKit, TypeScript and Supabase, tested with Vitest.',

    'projects.soundpulse.title': 'SoundPulse',
    'projects.soundpulse.desc':
      'A native Android music player in progress, built with Kotlin and Jetpack Compose on Media3/ExoPlayer inside a MediaSessionService. Developed in tagged phases with Conventional Commits and GitHub Actions CI.',

    'projects.financial-help.title': 'Financial Help',
    'projects.financial-help.desc':
      'A local-first Android finance app in progress, where financial events are the source of truth and balances are computed from them. Kotlin, Compose, Room and Hilt, with an initial Room → Firestore sync layer covered by integration tests on the Firebase Emulator.',

    'projects.attrition.title': 'Employee Attrition Analysis',
    'projects.attrition.desc':
      'An exploratory analysis of the IBM HR Analytics dataset in Python — pandas, SQLite/SQLAlchemy and Plotly in Jupyter — looking at the factors behind employee turnover.',

    'experience.label': 'Experience',
    'experience.period.2025-2026': '2025 — 2026',
    'experience.period.2025': '2025',
    'experience.period.2020-2026': '2020 — 2026',
    'experience.period.2026-present': '2026 — Present',
    'experience.period.2026': '2026',

    'experience.cognizant.title': 'Programmer Analyst Trainee — Cognizant',
    'experience.cognizant.detail':
      'Software Engineering Group, Application Managed Services. .NET developer in training on a client project.',

    'experience.kosmos.title': 'Technical Account Manager — Kosmos',
    'experience.kosmos.detail':
      'Implemented credit-application flows on a node-based low-code platform for financial-sector clients: business logic in JavaScript, new statuses, roles and role-based permissions, and documentation of complex flows so the team could reproduce them.',

    'experience.daimler.title': 'Intern Project — Daimler Truck México',
    'experience.daimler.detail':
      'One-year professional internship in the Digitalization area, on a project for Our People Team (OPT, HR). Migrated three HR modules from ASP Classic to React and .NET 8 (C# Web APIs, Entity Framework, SQL Server) and built Power BI dashboards.',

    'experience.hackathon.title': '1st Place — Genius Arena Hackathon',
    'experience.hackathon.detail':
      "Part of the team behind a microentrepreneurs app, Coppel's challenge.",

    'experience.education.title': 'Computer Systems Engineering — ITT Toluca',
    'experience.education.detail':
      'Graduated 2026; degree conferral in progress. Foundation in full stack development (React, .NET, C#), networking (CCNAv7), and Linux administration.',

    'contact.label': 'Contact',
    'contact.intro':
      'Want to talk about something on this site, or just connect? Feel free to reach out.',
    'contact.emailLabel': 'Email',
    'contact.copyEmail': 'Copy',
    'contact.copied': 'Copied',

    'contact.linkedin': 'LinkedIn',
    'contact.github': 'GitHub',
  },
  es: {
    'lang.label': 'Idioma',
    'meta.title':
      'Jonatan Eslava — Desarrollador de Software · .NET / React / SQL',
    'meta.description':
      'Desarrollador de software en Toluca, México. Web APIs en C#/.NET 8, React con TypeScript, SQL Server y Power BI. Proyectos, experiencia y CV en español e inglés.',
    'hero.availability': 'Desarrollador de software · Toluca, MX',
    'hero.name': 'Jonatan Eslava',
    'hero.tagline.pre': 'De APIs REST a',
    'hero.tagline.highlight': 'dashboards en Power BI',
    'hero.tagline.post': '— trabajo en todo el ciclo de vida de los datos.',
    'hero.cta.cv': 'Descargar CV',
    'hero.cv.other': 'También disponible en English',
    'about.label': 'Sobre mí',
    'about.bio.pre':
      'Egresado de Ingeniería en Sistemas Computacionales del Instituto Tecnológico de Toluca (2026). Pasé un año como ',
    'about.bio.italic1': 'practicante',
    'about.bio.mid':
      ' en el área de Digitalización de Daimler Truck México, en un proyecto para Our People Team (RR. HH.), construyendo aplicaciones en React y .NET 8 — y los ',
    'about.bio.italic2': 'dashboards',
    'about.bio.post':
      ' que le dan sentido a lo que esos sistemas producen. Hoy trabajo con .NET como Programmer Analyst Trainee en Cognizant.',
    'about.quote':
      'Disfruto el tramo completo entre capturar un dato y convertirlo en algo que alguien pueda usar para decidir.',
    'about.details.location': 'Ubicación',
    'about.details.locationValue': 'Toluca, MX',
    'about.details.role': 'Puesto actual',
    'about.details.roleValue': 'Programmer Analyst Trainee',
    'about.details.focus': 'Enfoque',
    'about.details.focusValue': 'Full Stack + Mobile + BI',
    'about.details.graduation': 'Egreso',
    'about.details.graduationValue': '2026',
    'stack.label': 'Stack',
    'stack.frontend': 'Frontend',
    'stack.mobile': 'Mobile',
    'stack.backend': 'Backend',
    'stack.database': 'Base de datos',
    'stack.bi': 'Data / BI',
    'stack.devops': 'DevOps',
    'stack.learning': 'Aprendiendo actualmente',

    'projects.label': 'Proyectos',
    'projects.category.work': 'Trabajo',
    'projects.category.hackathon': 'Hackathon — 1er lugar',
    'projects.category.personal': 'Proyecto personal',

    'projects.daimler.title': 'Modernización de sistemas HR',
    'projects.daimler.desc':
      'Migración de tres módulos de RR. HH. — horas extra, solicitudes de cambio de área y evaluaciones de desempeño (Impact Compass Navigator) — de ASP Classic a React y .NET 8 sobre la plataforma interna de Daimler Truck México. Incluye Web APIs en C#, Entity Framework, SQL Server y dashboards en Power BI.',

    'projects.hackathon.title': 'App para microempresarios',
    'projects.hackathon.desc':
      'App en React Native + Firebase con reconocimiento de voz por IA y analítica de uso, construida para el reto de Coppel en el Genius Arena Hackathon.',

    'projects.homeserver.title': 'Homeserver y sistema de logs',
    'projects.homeserver.desc':
      'Un homeserver personal con una arquitectura de logging modular, construido como vehículo para aprender Rust — límites de módulos, lifetimes y reglas de dependencia.',

    'projects.subnetting.title': 'Calculadora de subneteo IPv4',
    'projects.subnetting.desc':
      'Herramienta en HTML, CSS y JavaScript puro que calcula tablas completas de subneteo a partir de una IP y número de hosts — IP de red, rango útil, broadcast, máscara, prefijo y wildcard.',

    'projects.technical-journal.title': 'Technical Journal',
    'projects.technical-journal.desc':
      'Plataforma de documentación desarrollada con Next.js y MDX para publicar casos de estudio técnicos. Incluye generación automática de tabla de contenidos, progreso de lectura, diseño responsivo y soporte multilenguaje para documentar proyectos de software, infraestructura y análisis de datos.',

    'projects.job-tracker.title': 'Job Tracker',
    'projects.job-tracker.desc':
      'App Android en Flutter con Firebase (Auth con Google, Firestore y Storage) para registrar postulaciones, el CV enviado a cada una y sus fechas clave, con arquitectura por features y BLoC. Probada con pruebas unitarias y de widgets, pruebas de reglas de seguridad en Firebase Emulator y pruebas E2E en emulador Android; el CI en GitHub Actions corre análisis estático, formato, pruebas con cobertura y pruebas de reglas.',

    'projects.ops-terminal.title': 'Ops Terminal',
    'projects.ops-terminal.desc':
      'Gestor de proyectos personal con estética de terminal CRT retro — tareas con estado, prioridad y fecha, y rachas diarias de trabajo por proyecto. Hecho con SvelteKit, TypeScript y Supabase, con pruebas en Vitest.',

    'projects.soundpulse.title': 'SoundPulse',
    'projects.soundpulse.desc':
      'Reproductor de música nativo para Android en desarrollo, con Kotlin y Jetpack Compose sobre Media3/ExoPlayer en un MediaSessionService. Desarrollado por fases etiquetadas, con Conventional Commits y CI en GitHub Actions.',

    'projects.financial-help.title': 'Financial Help',
    'projects.financial-help.desc':
      'App de finanzas local-first para Android en desarrollo, donde los eventos financieros son la fuente de verdad y los saldos se calculan a partir de ellos. Kotlin, Compose, Room y Hilt, con una capa inicial de sincronización Room → Firestore cubierta por pruebas de integración en Firebase Emulator.',

    'projects.attrition.title': 'Análisis de rotación de personal',
    'projects.attrition.desc':
      'Análisis exploratorio del dataset IBM HR Analytics en Python — pandas, SQLite/SQLAlchemy y Plotly en Jupyter — sobre los factores detrás de la rotación de empleados.',

    'experience.label': 'Experiencia',
    'experience.period.2025-2026': '2025 — 2026',
    'experience.period.2025': '2025',
    'experience.period.2020-2026': '2020 — 2026',
    'experience.period.2026-present': '2026 — Actual',
    'experience.period.2026': '2026',

    'experience.cognizant.title': 'Programmer Analyst Trainee — Cognizant',
    'experience.cognizant.detail':
      'Software Engineering Group, Application Managed Services. Desarrollador .NET en formación en un proyecto para un cliente.',

    'experience.kosmos.title': 'Technical Account Manager — Kosmos',
    'experience.kosmos.detail':
      'Implementación de flujos de solicitud de crédito en una plataforma low-code basada en nodos para clientes del sector financiero: lógica de negocio en JavaScript, nuevos estatus, roles y permisos por rol, y documentación de flujos complejos para que el equipo pueda replicarlos.',

    'experience.daimler.title':
      'Intern Project (Residencia profesional) — Daimler Truck México',
    'experience.daimler.detail':
      'Residencia profesional de un año en el área de Digitalización, en un proyecto para Our People Team (OPT, RR. HH.). Migración de tres módulos de RR. HH. de ASP Classic a React y .NET 8 (Web APIs en C#, Entity Framework, SQL Server) y dashboards en Power BI.',

    'experience.hackathon.title': '1er lugar — Genius Arena Hackathon',
    'experience.hackathon.detail':
      'Parte del equipo en una app de microempresarios, reto de Coppel.',

    'experience.education.title':
      'Ingeniería en Sistemas Computacionales — ITT Toluca',
    'experience.education.detail':
      'Egresado en 2026, titulación en proceso. Formación en desarrollo full stack (React, .NET, C#), fundamentos de redes (CCNAv7) y administración Linux.',

    'contact.label': 'Contacto',
    'contact.intro':
      '¿Quieres platicar sobre algo de este sitio o simplemente conectar? No dudes en escribirme.',
    'contact.emailLabel': 'Correo',
    'contact.copyEmail': 'Copiar',
    'contact.copied': 'Copiado',
    'contact.linkedin': 'LinkedIn',
    'contact.github': 'GitHub',
  },
} as const;
