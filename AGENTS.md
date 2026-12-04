# AGENTS.md — Amir's Portfolio (Next.js)

## Project
Bilingual (fa default RTL / en LTR) single-page portfolio. Next.js App Router + TypeScript + Tailwind. A contact Inbox writes to a local JSON file.

## Read first
- `docs/kit/04a-PRD.md`, `docs/kit/02-design-system.md`, `docs/kit/03-content.md`, `GLOSSARY.md`.

## Hard rules
- Persian text: `letter-spacing: 0`, line-height ≥ 1.8 for body, logical CSS properties. Mirror only directional icons.
- Fonts are bundled locally (`next/font/local`).
- Optional links stay hidden when empty. The phone number from the résumé is public, on the contact band and in the downloadable PDF.
- Respect `prefers-reduced-motion`. The skills marquee has a pause control.
- Do not copy text, images or logos from mehrvarzuxui.ir.
- Talentaz is a co-founder Project and stays first.

## Commands
- `npm run dev` · `npm run build` · `npm run lint` · `npm test`

## Done means
Typecheck + lint + build pass; checked at 360 and 1440 px in fa and en, light and dark.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
