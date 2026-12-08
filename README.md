# meltz90.github.io (2027 redesign)

A single-page portfolio with no build step: just `index.html` and `assets/`.

## SEO & growth (2027)

Comprehensive SEO, structured data, AEO/GEO, performance and lead-generation improvements have been applied directly to the codebase. See the implementation notes below.

### Files added
| File | Purpose |
|------|---------|
| `robots.txt` | Search engine crawling policy; points to sitemap |
| `sitemap.xml` | Indexable URL list (homepage + 404) |
| `llms.txt` | Experimental LLM/AI-search context file |
| `404.html` | Custom, branded 404 page with navigation back into the site |

### Files modified
| File | Changes |
|------|---------|
| `index.html` | SEO meta tags (title, description, keywords, robots, canonical, Open Graph, Twitter), search-verification meta placeholders, JSON-LD structured data (Person, WebSite, ProfilePage, BreadcrumbList, Service), semantic `<h1>`, breadcrumb nav, image `alt` attributes, FAQ section (AEO/GEO), Blog/Insights section with client-side search, Hire/Lead-Gen section, résumé-download CTAs, social links, analytics placeholders (GA4 / GSC / Bing / Clarity), performance & accessibility tweaks |

### Editing content
All projects, capabilities and marquee words live in one block at the top of the
`<script>` in `index.html` (`PROJECTS`, `CAPS`, `MARQUEE`, `EMAIL`, plus new
`BLOG` and `ANALYTICS`).

To add a project:
1. Put the image in `assets/thumb/<id>.webp` (1200×750, used for cards and previews)
   and `assets/full/<id>.webp` (up to 1600px wide, shown in the viewer).
2. Add an entry to `PROJECTS` with the same `id`. Optional fields: `links` (buttons
   in the viewer) and `narrow: true` (for phone screenshots).

To add a blog article, add an entry to `BLOG` with `id`, `title`, `date`,
`updated`, `category`, `excerpt`, `read` and `anchor`.

## Manual configuration (owner action required)

The following placeholders must be replaced with real values before the site goes live:

1. **Canonical domain** — `index.html` uses `https://meltz90.github.io/`. If you use a custom domain, update `rel="canonical"`, `og:url`, `twitter:image`, `sitemap.xml`, `llms.txt`, `robots.txt` and the JSON-LD `@id` values accordingly.
2. **Google Analytics 4** — set `ANALYTICS.ga4` to your measurement ID and `ANALYTICS.enabled = true`.
3. **Google Search Console** — replace `google-site-verification` meta content; verify property in GSC.
4. **Bing Webmaster Tools** — replace `msvalidate.01` meta content; verify property.
5. **Microsoft Clarity** — set `ANALYTICS.clarity` to your project ID (optional).
6. **Résumé PDF** — add `assets/resume.pdf` and update the `href` on `#download-resume` and `#contact-download-resume` (currently placeholders that show a toast).
7. **Social profiles** — update LinkedIn/GitHub URLs in the Contact section and JSON-LD `sameAs` as appropriate.
8. **Deploy** — Replace the contents of the `meltz90.github.io` repo with this folder and push. GitHub Pages serves static HTML only; no server-side dependencies were introduced.

## Features
- Light and dark themes (follows the system setting and remembers the choice)
- ⌘K / Ctrl+K quick-actions menu (also opens from the menu button on mobile)
- Work index in list or grid view, filters, a cursor-following preview, and a
  full-screen viewer with ←/→ keys
- Live Manila clock, copy-email button, respects reduced-motion settings
- FAQ section optimized for AI Overviews / answer engines
- Blog/Insights index with search, categories, publication/update dates
- Hire/lead-generation CTAs: View my projects, Discuss a project, Download résumé, Request a consultation
- JSON-LD structured data for Person, WebSite, ProfilePage, BreadcrumbList and Service
- robots.txt, sitemap.xml, llms.txt and a custom 404 page

## Limitations
- Single-page architecture: individual blog article pages are not generated (no build step). Blog `anchor` links currently scroll within the page; for full per-article indexability, create separate HTML files (e.g. `blog/<id>.html`) and update `BLOG[].anchor`, then add them to `sitemap.xml`.
- No backend: the résumé download and "contact" flows are `mailto:` / client-side placeholders. For a working contact form with spam protection, integrate a static-form service (e.g. Formspree, Getform) or a serverless function outside GitHub Pages.
- Analytics event helpers (`window.gtag?.('event', …)`) are commented out; uncomment and wire to interactions once GA4 is configured.
- Structured data uses the GitHub Pages default domain; update for custom domains.

## Original features (unchanged)
- Work, About, Capabilities, Contact sections
- Project cards/previews and viewer sourced from `assets/thumb` and `assets/full`
- Original full-size images are still in `assets/`
