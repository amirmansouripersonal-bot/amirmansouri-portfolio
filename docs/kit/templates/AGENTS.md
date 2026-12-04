# AGENTS.md — Amir's Portfolio (Next.js)

## Project
Bilingual (fa default RTL / en LTR) single-page portfolio. Next.js App Router + TypeScript + Tailwind. Deployed on Vercel.

## Read first
- `docs/kit/04a-PRD.md` (requirements), `docs/kit/02-design-system.md` (tokens), `docs/kit/03-content.md` + `03-content.json` (content), `GLOSSARY.md` (vocabulary).

## Hard rules
- **Never publish a phone number** (site, metadata, JSON-LD, résumé PDF).
- Persian text: `letter-spacing: 0`, line-height ≥ 1.8 for body, use logical CSS properties (margin-inline, inset-inline-start, text-align: start). Mirror only directional icons.
- Fonts are bundled locally (`next/font/local`); no build-time network fetches.
- Optional content fields (github, project url) are hidden when empty; no placeholder links.
- Respect `prefers-reduced-motion`; every animated thing has an off switch or is purely decorative.
- No new dependency for something the browser/Next/Tailwind already does.
- Do not copy text, images or logos from mehrvarzuxui.ir.

## Commands
- `npm run dev` · `npm run build` · `npm run lint` · `npm test`

## Done means
Typecheck + lint + build pass; checked at 360/768/1024/1440 px in fa+en, light+dark; no console errors.
