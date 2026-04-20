---
name: cvm-finance-design
description: Use this skill to generate well-branded interfaces and assets for CVM Finance and Credit Corporation, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

Core files:
- `README.md` — brand context, content + visual foundations, iconography
- `colors_and_type.css` — CSS variables: colors, type scale, spacing, radii, shadows, motion
- `assets/logo/` — logo lockups (navy, reversed, badge-only)
- `assets/products/` — 5 product hero posters (pension, OFW/seaman, teachers, Sangla OR/CR, Sangla Titulo)
- `assets/photos/` — brand photography
- `ui_kits/website/` — working interactive recreation of the marketing site

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. Always link `colors_and_type.css` for tokens. Photography is central to CVM — reach for `assets/photos/` and `assets/products/` before inventing visuals.

If working on production code, you can copy assets and read the rules in `README.md` to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions (especially: which audience — pensioners, OFWs, teachers, entrepreneurs; which product; Taglish vs English-only), and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

Brand rules never to break:
- Two-color brand: navy blue `#16348c` + warm yellow `#FFC20E` + white. No third hue.
- 18px default body (pensioner-legible). 48px minimum touch target.
- No emoji in UI. The only ornament is the script "Sulit ka dito!" tagline.
- Photography is real Filipinos, warm white balance, community energy.
- Headlines are condensed ALL CAPS display type. Body is Inter.
