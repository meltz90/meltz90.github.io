# meltz90.github.io (2027 redesign)

A single-page portfolio with no build step: just `index.html` and `assets/`.

## Editing content
All projects, capabilities and marquee words live in one block at the top of the
`<script>` in `index.html` (`PROJECTS`, `CAPS`, `MARQUEE`, `EMAIL`).

To add a project:
1. Put the image in `assets/thumb/<id>.webp` (1200×750, used for cards and previews)
   and `assets/full/<id>.webp` (up to 1600px wide, shown in the viewer).
2. Add an entry to `PROJECTS` with the same `id`. Optional fields: `links` (buttons
   in the viewer) and `narrow: true` (for phone screenshots).

## Features
- Light and dark themes (follows the system setting and remembers the choice)
- ⌘K / Ctrl+K quick-actions menu (also opens from the menu button on mobile)
- Work index in list or grid view, filters, a cursor-following preview, and a
  full-screen viewer with ←/→ keys
- Live Manila clock, copy-email button, respects reduced-motion settings

## Deploy
Replace the contents of the `meltz90.github.io` repo with this folder and push.
The original full-size images are still in `assets/`, so nothing linked elsewhere breaks.
