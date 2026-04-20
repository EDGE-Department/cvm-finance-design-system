# CVM Finance — Website UI Kit

Hi-fi interactive recreation of the CVM Finance marketing website, built against the project's design tokens in `../../colors_and_type.css`.

## Run
Open `index.html`. Click-through between Home → Products → Product Detail → Branches → Calculator → About. Route persists in `localStorage`.

## Screens included
- **Home** — hero (display headline + script tagline + trust pills), product grid, navy stats band, testimonial, yellow CTA
- **Products** — 6-card grid with filter-ready layout
- **Product Detail** — poster + requirements checklist + required documents + apply CTAs
- **Branches** — live-search over 56 branches, grouped by region, yellow underline on region titles
- **Loan Calculator** — range sliders, live computation, blue result card
- **About** — story, stats, mission/vision, sister companies

## Components
- `Header` — sticky, blurred, logo + nav + yellow CTA
- `Footer` — navy, 4-col, reversed logo + script tagline
- `HomePage`, `ProductsPage`, `ProductDetailPage`, `BranchesPage`, `CalculatorPage`, `AboutPage`
- `data.js` — `PRODUCTS` array (source of truth for loan info)

## Caveats
- Motorcycle Loan poster is missing; detail page renders a clean typographic fallback.
- Branch addresses + phone numbers are dummy; real per-branch data not supplied.
- Navigation state is persisted with `localStorage` so iterative design reloads return to the current view.
