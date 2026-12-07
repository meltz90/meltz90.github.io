# Mel Catuiran — Personal Portfolio (2027 Edition)

Premium, production-ready personal portfolio website for **Mel Catuiran**,
Solutions Architect | AI & Workflow Automation Specialist | Product UX Strategist.

Built for GitHub Pages static hosting.

## Tech Stack

- [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) — build tool & dev server
- [Tailwind CSS](https://tailwindcss.com/) — styling & design tokens
- [Framer Motion](https://www.framer.com/motion/) — animations & interactions
- [Lucide React](https://lucide.dev/) — icons
- [React Router](https://reactrouter.com/) — client-side routing (case studies)

## Project Structure

```
public/             # Static assets served by GitHub Pages
  assets/           # Project images, profile photo, CV
  404.html          # SPA fallback for GitHub Pages client-side routes
  robots.txt        # Search engine crawling rules
  sitemap.xml       # SEO sitemap
src/
  data/             # Centralised content (personal, projects, experience, skills, services, social)
  components/       # Reusable UI, layout, and section components
  hooks/            # Custom React hooks (theme, scroll, media)
  lib/              # Utility helpers (cn, formatting)
  pages/            # Route-level pages (Home, CaseStudy)
  types/            # TypeScript type definitions
  App.tsx           # App shell, router, theme provider
  main.tsx          # Entry point
  index.css         # Tailwind directives + base styles
```

## Content Management

All editable content lives in `src/data/` as TypeScript configuration files:

| File | Contents |
|------|----------|
| `personal.ts` | Name, headline, roles, description, email, location, profile image, CV file, availability |
| `experience.ts` | Career timeline entries |
| `projects.ts` | Portfolio projects, categories, thumbnails, links |
| `skills.ts` | Categorised technology stack |
| `services.ts` | Professional service offerings |
| `social.ts` | Verified social & contact links |
| `nav.ts` | Navigation items |

Update these files without touching UI components.

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm (bundled with Node)

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

The site opens at `http://localhost:5173`.

### Production build

```bash
npm run build
```

Outputs to the `dist/` folder.

### Preview the production build locally

```bash
npm run preview
```

## GitHub Pages Deployment

This site is designed for a **GitHub Pages user/organisation site** (`meltz90.github.io`), which is served from the root of the repository (`base: '/'`).

### Option A: Deploy from the `main` branch (root)

1. Push the repository to `https://github.com/meltz90/meltz90.github.io.git`
2. In the repository Settings → Pages:
   - Source: **Deploy from a branch**
   - Branch: `main` (or `master`), folder: `/ (root)`
3. GitHub Pages builds and serves the site. Because this is a Vite SPA, you must
   commit the built output OR use GitHub Actions to build.

### Option B: GitHub Actions (recommended — builds on push)

Add `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: dist

      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

Note: `base` in `vite.config.ts` defaults to `'/'`, which is correct for a user/organisation site.  
If you ever deploy to a **project repository** (e.g. `meltz90/portfolio`), change
`vite.config.ts` `base` to `'/portfolio/'` (with trailing slash).

### Client-side routing on GitHub Pages

Case-study routes such as `/projects/hr-notification-automation` use the browser
history API. GitHub Pages serves `public/404.html` for unknown paths; that file
redirects to `index.html` preserving the original path, and the React app renders
the matching case study. No backend is required.

## Theme

Dark mode (`#080C14`) is the default. A light/dark toggle is in the navigation.
The user's choice is saved to `localStorage` and respects `prefers-color-scheme`
when no preference is stored.

## Accessibility & Performance

- Semantic HTML, ARIA labels, keyboard navigation, focus management
- Reduced-motion support (`prefers-reduced-motion`)
- Lazy-loaded, optimised images (WebP/AVIF recommended)
- Font loading via `display=swap` preconnect
- SEO: meta tags, Open Graph, Twitter cards, structured data, sitemap, robots.txt
- Targets: Lighthouse Performance 95+, Accessibility 95+, Best Practices 95+, SEO 95+

## License

Copyright © 2026 Mel Catuiran. All rights reserved.
