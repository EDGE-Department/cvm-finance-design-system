# Deploy

This folder is a **static site** — no build step. The `index.html` at the project root is the marketing site landing page.

## Deploy targets (any will work)

- **Netlify / Vercel / Cloudflare Pages** — drag-and-drop the project folder, or connect a Git repo. No build command, publish directory is `/`.
- **GitHub Pages** — push to a repo, enable Pages on the `main` branch, root folder.
- **Any static host** — upload the full project folder via FTP/S3/etc.

### Structure
```
index.html               ← marketing site (landing page)
colors_and_type.css      ← design tokens
site.css                 ← site layout
js/                      ← React + JSX component files
assets/                  ← logos, product posters, photography
preview/                 ← design-system preview cards
ui_kits/website/         ← original dev location (can be deleted before deploy)
README.md / SKILL.md     ← design-system docs (can be deleted before deploy)
```

### Before you publish

- Swap placeholder branch phone numbers in `js/BranchesPage.jsx`
- Replace logo recreations in `assets/logo/` with official SVG/AI
- Drop in the missing **Motorcycle Loan** poster at `assets/products/motorcycle-loan.png` and wire it in `js/data.js`
- Swap font substitutions (Archivo Black → brand display, Caveat → brand script) in `colors_and_type.css`

### Optional cleanup for a lean production bundle

You can safely delete for production:
- `ui_kits/` (duplicate of root files — kept as a dev workspace)
- `preview/` (internal design-system cards — not linked from the site)
- `uploads/`, `README.md`, `SKILL.md` (docs)

### Performance note

The site uses in-browser Babel compilation for JSX (good for iteration, adds ~100ms on first load). For a production-grade bundle, pre-compile the JSX to plain JS — ask and I can do a pass.
