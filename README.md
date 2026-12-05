# Jonatan Eslava — Portfolio

Personal portfolio built with [Astro](https://astro.build) and [Tailwind CSS v4](https://tailwindcss.com), showcasing full stack development and data/BI work. Bilingual (English / Spanish) with static routing, no client-side frameworks.

**Live site:** [jonatan-portfolio.onrender.com](https://jonatan-portfolio.onrender.com)

## Features

- **Bilingual (EN/ES)** via Astro's built-in i18n routing — `/` for English, `/es/` for Spanish, no JS runtime required
- **Editorial design system** — Fraunces (serif) + Archivo (sans), a custom 5-color palette, square corners, no rounded UI
- **Bento-style stack section** — technologies grouped by category (Frontend, Mobile, Backend, Database, DevOps, Data/BI) with brand icons that go from grayscale to color on hover
- **Language-aware Technical Journal links** — each project's Journal link opens the case study in the same language as the page
- **Dual CV download** — the primary button follows the site's current language; a secondary link always offers the other language
- **SEO** — per-language title and description, canonical URLs, `hreflang` alternates, Open Graph images per language, sitemap and `robots.txt`
- **Copy-to-clipboard contact button** — with a fallback for non-secure contexts (e.g. testing over local network via HTTP)
- **Mobile-first** — every section is designed for small screens first, then enhanced for desktop

## Tech stack

| Category  | Tools                                       |
| --------- | ------------------------------------------- |
| Framework | Astro                                       |
| Styling   | Tailwind CSS v4 (`@tailwindcss/vite`)       |
| Language  | TypeScript                                  |
| SEO       | `@astrojs/sitemap`, Open Graph meta tags    |
| Icons     | [Simple Icons](https://simpleicons.org) CDN |
| Fonts     | Fraunces, Archivo (Google Fonts)            |
| Hosting   | Render (Static Site)                        |

## Project structure

```
public/
├── cv/               # CV PDFs (EN / ES)
├── og-en.png         # Open Graph preview images, one per language
├── og-es.png
├── robots.txt
└── favicon.ico, apple-touch-icon.png
src/
├── components/       # Section components (Hero, About, Stack, Projects, Experience, Contact)
├── data/             # Pure content data (projects.ts, stack.ts, experience.ts, contact.ts)
├── i18n/             # Translation dictionary (ui.ts), helpers (utils.ts) and CV paths (cv.ts)
├── layouts/          # Base Layout.astro (fonts, SEO meta tags, global CSS import)
├── pages/
│   ├── index.astro   # English (default locale)
│   └── es/
│       └── index.astro  # Spanish
└── styles/
    └── global.css    # Tailwind import + design tokens (@theme)
```

## Getting started

Requires Node.js 22.22.1 or newer and [pnpm](https://pnpm.io).

```bash
# install dependencies
pnpm install

# start dev server (also exposed on the local network)
pnpm dev

# build for production
pnpm build

# preview the production build locally (includes sitemap and robots.txt)
pnpm preview
```

Stop the dev server before adding or removing dependencies — pnpm relocates packages inside `node_modules/.pnpm/` and a running server keeps the old paths.

## Adding content

- **Projects:** edit `src/data/projects.ts`, then add matching translation keys (`projects.<key>.title`, `projects.<key>.desc`) in `src/i18n/ui.ts` for both `en` and `es`. Store Technical Journal links **without** a locale prefix (e.g. `https://technical-journal.onrender.com/projects/job-tracker`); `ProjectLinks.astro` adds `/en/` or `/es/` based on the page.
- **Stack/technologies:** edit `src/data/stack.ts`. Icons use [Simple Icons](https://simpleicons.org) slugs (e.g. `react`, `dotnet`, `flutter`) — check the site for the exact slug if an icon doesn't load.
- **Experience:** edit `src/data/experience.ts` and its translation keys under `experience.*`. New periods need an `experience.period.<period>` key in both languages.
- **SEO text:** edit `meta.title` and `meta.description` in `src/i18n/ui.ts`.
- **Contact links:** edit `src/data/contact.ts`.
- **CVs:** replace the PDFs in `public/cv/` keeping the same file names, so existing links keep working. Paths live in `src/i18n/cv.ts`.

## Deployment (Render)

1. Push the repository to GitHub.
2. On [Render](https://render.com), create a **New Static Site** and connect the repo.
3. Configure:
   - **Build Command:** `pnpm install --frozen-lockfile && pnpm build`
   - **Publish Directory:** `dist`
4. Deploy — Render rebuilds automatically on every push to the connected branch.
5. After deploying, submit `https://jonatan-portfolio.onrender.com/sitemap-index.xml` in [Google Search Console](https://search.google.com/search-console).

## License

Personal project — feel free to use the structure as a reference, but please don't copy the content as your own.
