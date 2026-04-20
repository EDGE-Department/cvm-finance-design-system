# CVM Finance Design System

Design system for **CVM Finance and Credit Corporation** — a 100% Filipino-owned lending company founded 1994, headquartered in Taytay, Rizal. ISO 9001:2015 certified, part of The Saint Joseph Group, Inc., with 56 branches across Luzon.

> Tagline: **"Sulit ka dito!"** · Core values: **"Tiwala at Malasakit"** (Trust and Care)

---

## Sources consulted

- **Brief / notes** provided inline with the project kickoff (brand palette, product list, branch network, page inventory, social links, copy tone guidance).
- **Uploaded imagery** in `uploads/` — marketing product posters, About Us hero, team/community collage, Angono branch focus group photo.
- **GitHub repo** `EDGE-Department/cvm-finance` — **was referenced but not accessible** at the time of building (the GitHub App is not installed on the `EDGE-Department` organization and a public fetch on `main` returned 404). If the repo is later installed/opened, re-run the design pass to verify exact component names, copy, and any additional brand tokens.
- **Website** [cvmfinance.com](https://cvmfinance.com) — referenced in the brief; treat as the source of truth for any pixel-level copy disputes.

---

## Products represented (6)

| # | Product | Who it's for | Hero motif |
|---|---|---|---|
| 1 | **Pension Loan** | SSS / GSIS / PVAO pensioners | Smiling senior couple outdoors |
| 2 | **Private Teachers Loan** | Private-school teachers & staff | Three teachers, school building bg |
| 3 | **OFW & Seaman's Loan** | Overseas Filipino workers & seafarers | Nurse, seafarer, worker on world map |
| 4 | **Sangla OR/CR** | Vehicle owners (car, truck, tricycle, tricab, motorcycle) | SUV, sedan, motorcycle over city skyline |
| 5 | **Sangla Titulo** | Land/condo title holders | Modern house exterior |
| 6 | **Motorcycle Loan** | Buyers of brand-new motorcycles from accredited dealers | *(no poster supplied — placeholder needed)* |

Each poster in `assets/products/` follows an **identical template**: CVM logo top-center, massive condensed navy headline, optional yellow pill listing sub-categories, full-bleed lifestyle photo anchored at the bottom, cream-to-yellow gradient wash behind.

---

## CONTENT FUNDAMENTALS — Copy, tone, voice

CVM's voice is **warm, trustworthy, and unmistakably Filipino**. It speaks to ordinary working people — pensioners, teachers, OFWs, small business owners — and avoids both corporate jargon and hard-sell urgency. The tagline *"Sulit ka dito!"* ("You're worth it here!" / "You get your money's worth here!") sets the register: friendly, a little colloquial, rooted in value.

### Voice rules

- **Taglish by design.** English is the default for product names and formal copy; Tagalog words surface in emotional beats and product names that are already in common speech: *Sangla OR/CR*, *Sangla Titulo*, *Sulit ka dito*, *Tiwala at Malasakit*. Don't force translation — "Sangla Titulo" stays "Sangla Titulo."
- **Second person, inclusive.** "Your pension," "your property," "we're here for you." Never "the borrower" or "the client." Avoid "I" — the brand is collective.
- **Plain words over polite-formal.** Write "get cash quickly" not "expedite the disbursement of your requested loan proceeds." Aimed at readers 60+ and first-time borrowers.
- **Filipino-centric benefits framing.** Lead with the family outcome, not the interest rate. "Pambayad sa tuition ng anak." "Pang-emergency sa bahay." "Puhunan sa negosyo."
- **No emoji.** The brand tone carries warmth through photography and color, not 😊.
- **Casing.** Product names are Title Case ("Pension Loan"). Hero posters are **ALL CAPS** condensed. Body copy is sentence case. Yellow pill labels are ALL CAPS with pipe separators: `SSS LOAN  |  GSIS LOAN  |  PVAO LOAN`.
- **Punctuation.** Exclamation points are allowed sparingly — *Sulit ka dito!* keeps its mark. Otherwise declarative.
- **Trust markers come in quantities.** "Since 1994." "56 branches." "ISO 9001:2015." "200+ employees." Numbers carry more weight than adjectives.

### Example phrases

> ✅ "Your monthly pension is your ticket to cash today."
> ✅ "Keep driving your vehicle — we only hold the OR/CR."
> ✅ "56 branches across Luzon. Walk in, walk out with cash."
> ✅ "Sulit ka dito! Trusted since 1994."

> ❌ "Our proprietary credit-scoring engine optimizes your loan disbursement."
> ❌ "🔥 Lowest rates guaranteed!!! 💰"
> ❌ "The Corporation extends facilities to qualified applicants."

### Do / Don't on calls-to-action

| Do | Don't |
|---|---|
| Apply Now | Click here |
| Find a Branch | Branches |
| Compute My Loan | Calculator |
| Talk to Us | Submit inquiry |

---

## VISUAL FOUNDATIONS

### Color

CVM is a **two-color brand**: **deep navy blue** `#16348c` and **warm yellow** `#FFC20E`. White is the canvas. Everything else is a shade of gray for type hierarchy. Resist introducing a third hue — it dilutes the signal.

- Blue is authority: logo badge, headlines, body text on white, primary CTA.
- Yellow is warmth: the tagline pill, hover highlights, secondary CTA, spot accents.
- Together they're high-contrast and legible for older eyes — critical for the pensioner audience.

### Typography

- **Display (hero posters, landing hero headlines):** heavy condensed sans, ALL CAPS, set at `clamp(44px, 7vw, 88px)` with tight `-0.02em` tracking. Using **Archivo Black** as the substitute (flag to user).
- **UI / body:** **Inter** 400/600/800 across the interface. Inter was chosen for clarity at small sizes and its strong weight range — the older demographic needs clear distinction between body and emphasis.
- **Script tagline:** *Sulit ka dito!* is always set in a handwritten italic script. Using **Caveat** as the substitute (flag to user).
- **Default body size is 18px, not 16.** This is intentional for pensioner legibility. 16px is reserved for secondary UI.

### Spacing, layout, radii

- **4px base** scale (4/8/12/16/20/24/32/40/48/64/80/96).
- **Cards:** 18px radius by default, 24px for marketing / hero cards, `pill` (999px) for buttons and tags.
- **Container max-widths:** 1200px standard, 840px for reading content (About, legal).
- **Touch targets ≥ 48px** everywhere — per brief requirement for older users.

### Backgrounds

Three patterns only:

1. **Plain white** — default product/reading surfaces.
2. **Cream-to-yellow wash** — `linear-gradient(180deg, #fffdf3, #fff8dc 55%, #ffffff)` — used on hero posters and landing hero. Soft and sunlit, never saturated.
3. **Deep navy** — `#0a2540` — footer, About section breakers, final-CTA blocks. White type, yellow accents.

**No bluish-purple gradients. No repeating patterns. No busy textures.** Photography carries the texture.

### Photography

CVM's photography is its secret weapon. Always:

- **Real Filipinos**, never stock foreigners. Pensioners, teachers, OFWs, families — warm expressions, slightly posed, bright daylight.
- **Warm white balance**, never cool or desaturated. The world feels sunny.
- **Community energy**: team photos, groups, hands-in shots, "OK" hand gestures, balloons, tarpaulins. Celebrate the workforce, not just the product.
- **Branch interiors**: blue-and-yellow branded uniforms, lanyards, visible signage. Show the physical presence.

For loan-product hero posters the subject is the customer archetype (pensioner couple, teacher trio, OFW/seaman trio, vehicles, house) silhouetted over the warm wash.

### Borders, shadows, elevation

- **Borders** are 1px `#dfe4ec` for cards and inputs. Never black, never heavy.
- **Shadow system** runs from `xs` (inputs, subtle lift) through `md` (cards) to `brand`/`accent` (tinted drop shadows for CTAs — blue-tinted for primary, yellow-tinted for secondary).
- **Protection scrims** over photography use a bottom-up `rgba(10,37,64, 0 → 0.65)` gradient to keep white text legible.

### Motion

- **Easing** `cubic-bezier(0.2, 0.7, 0.2, 1)` ("ease-out") is the default — confident settle, no bounce.
- **Durations** 150ms for hovers, 240ms for panels, 400ms for page sections.
- **Scroll-in fades** at 400ms with 24px upward translate; respect `prefers-reduced-motion`.
- No bounces, no springy physics, no parallax. Restrained and trustworthy.

### Hover / press states

| State | Effect |
|---|---|
| Button hover (primary blue) | Lighten to `#1e3fa8`, lift `translateY(-1px)`, shadow `--shadow-brand` intensifies |
| Button hover (yellow accent) | Darken to `#e6a800`, no lift |
| Link hover | Underline + color shift to `--cvm-blue-600` |
| Card hover | `translateY(-2px)`, shadow `md → lg`, 240ms |
| Press (any) | `translateY(0)`, shadow back to resting, immediate |
| Focus | 2px outline `--cvm-yellow`, 2px offset — visible, brand-tinted |

### Transparency & blur

Used sparingly. The sticky header on scroll uses `rgba(255,255,255,0.9)` with `backdrop-filter: blur(10px)` over photo hero. Modal scrims are `rgba(10, 37, 64, 0.5)`. That's it — no frosted cards, no glassmorphism.

---

## ICONOGRAPHY

CVM's public-facing marketing is remarkably **icon-light** — trust is carried by photography, the logo badge, and typography. The product posters use no icons at all; just photos + yellow pill categories.

For UI we use **[Lucide](https://lucide.dev)** (CDN) as the working icon set: clean 1.5px strokes, rounded joins, neutral and legible at 24px. This is a **substitution** — CVM has no published icon library, so Lucide is our tasteful default until real brand icons exist.

### Rules

- **Stroke weight: 1.75–2px** consistently. Never mix filled and stroked in the same view.
- **Default icon color** follows surrounding text (`currentColor`), so most icons are navy (`--fg-1`).
- **Brand icons** (the circular CVM badge, see `assets/logo/cvm-badge.svg`) can stand alone in hero contexts.
- **No emoji** in UI. The only approved ornament is the script "Sulit ka dito!" tagline.
- **Unicode ornaments**: the pipe character `|` is used as a separator in yellow pill labels (`SSS LOAN | GSIS LOAN | PVAO LOAN`). That's it.
- **Trust badges** (ISO 9001:2015, "Since 1994", "100% Filipino-Owned", "56 Branches") are typeset in yellow/blue pills, not illustrated seals.

### Assets in `assets/`

- `assets/logo/cvm-finance-logo.svg` — full horizontal lockup (badge + wordmark + script tagline), navy on white
- `assets/logo/cvm-finance-logo-white.svg` — white-on-dark / reversed variant (badge becomes yellow)
- `assets/logo/cvm-badge.svg` — standalone circular CVM badge, for favicons and tight spaces
- `assets/products/` — the 5 provided loan posters (pension, OFW/seaman, private-teachers, Sangla OR/CR, Sangla Titulo)
- `assets/photos/` — About Us hero, team photo, company collage for the About page

> **Missing assets flagged for the user:**
> - Official logo files (SVG/PNG/AI) — I recreated the lockup from reference; please swap in the authoritative files.
> - **Motorcycle Loan** hero poster (#6) — not supplied. Follow the existing template.
> - Official script font for "Sulit ka dito!" — using **Caveat** as a stand-in.
> - Official display font for hero headlines — using **Archivo Black** as a stand-in.

---

## Index (this project)

| Path | Purpose |
|---|---|
| `README.md` | This file — brand context, content + visual foundations, iconography |
| `SKILL.md` | Agent-compatible skill entry point |
| `colors_and_type.css` | CSS variables for colors, type scale, spacing, radii, shadows, motion |
| `assets/logo/` | Logo lockups (navy, white, badge-only) |
| `assets/products/` | Product hero posters (pension, OFW, teachers, Sangla OR/CR, Sangla Titulo) |
| `assets/photos/` | Brand photography (About, team, collage) |
| `preview/` | Design-system cards shown in the Design System tab |
| `ui_kits/website/` | Hi-fi recreation of the CVM Finance marketing website |

### UI kits

- **`ui_kits/website/`** — marketing website UI kit with Home, Products, Product Detail, Branches, Loan Calculator screens. Open `ui_kits/website/index.html` for an interactive click-through.

---

## Caveats & next steps

1. **Repo access**: the GitHub repo was not importable; verify component names and copy details once access is fixed.
2. **Font substitutions**: Archivo Black (display) and Caveat (script) are stand-ins — provide the official brand fonts when available.
3. **Logo**: the lockups under `assets/logo/` are faithful recreations from reference imagery. Please swap in the official SVG/AI source files.
4. **Missing poster**: Motorcycle Loan needs its own hero poster in the existing template.
5. **Color precision**: `#16348c` (blue) and `#FFC20E` (yellow) are taken from the brief; minor adjustments may be needed to match brand-book Pantones.
