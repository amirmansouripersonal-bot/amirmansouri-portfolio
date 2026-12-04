# 04a — PRD پورتفولیوی امیر منصوری (Seed برای اسکیل‌های AI Hero)

> این سند **ورودی** `/grill-with-docs` است (نه خروجی نهایی). بعد از grilling، `/to-spec` (یا در نسخه‌های قدیمی‌تر `/to-prd`) نسخهٔ نهایی را می‌سازد. قالب سرفصل‌ها دقیقاً قالب `to-spec` است (Problem Statement, Solution, User Stories, Implementation Decisions, Testing Decisions, Out of Scope, Further Notes) — نشانی: `skills/engineering/to-spec/SKILL.md` در github.com/mattpocock/skills.
> زبان: انگلیسی (برای AI). متن‌های محتوا در `03-content.md`.
> طبق قاعدهٔ `to-spec`: مسیر فایل و کد در PRD نیاید.

---

## Problem Statement

Amir Mansouri is a product manager (TomanCash), business-school manager (Academy Hamrah Aval), and co-founder of Talentaz. He needs a professional personal portfolio website to (1) introduce himself, (2) show his skills, (3) present real projects with description, technologies/methods and a link to the live product or source, (4) provide contact routes and professional links, and (5) work well on mobile, tablet and desktop. It is a course assignment *and* a real artifact for entering the job market, so it must look distinctive, load fast, and be easy to keep updating. He does not have GitHub source for most projects (they are product/education work), so "projects" must show *product thinking* (problem → role → action → result), not only screenshots. His phone number must never be published.

## Solution

A bilingual (Persian default with full RTL, English secondary) single-page portfolio built with Next.js. A fixed sidebar (desktop) / top bar + bottom tab bar (mobile) provides navigation over these sections: Hero, About, Skills, Projects, Experience & Education, Certificates/Awards, Contact. The visual language is warm, educational and precise (see design system), inspired structurally by a reference portfolio (mehrvarzuxui.ir) but not copied. Projects appear in a filterable horizontal rail; each opens a detail dialog with a short case study. Content is typed data, not a CMS. Deployed on Vercel.

## User Stories

1. As a recruiter, I want to understand who Amir is and what he does within five seconds of landing, so that I can decide whether to keep reading.
2. As a recruiter, I want the hero to show his title and 3 headline metrics (+30% taxi sales, +20% flight sales, +60% sales performance), so that I see impact immediately.
3. As a hiring manager, I want to download his résumé as a PDF, so that I can forward it internally.
4. As a hiring manager, I want the downloadable résumé to contain no phone number, so that his privacy is respected.
5. As a visitor, I want to switch between Persian and English at any time without losing my scroll position or section, so that I can read in my preferred language.
6. As a Persian reader, I want the site to be truly right-to-left (layout, alignment, icon direction, number formatting, proper font), so that it feels native, not translated.
7. As an English reader, I want all content available in English with correct left-to-right layout, so that I can share the link internationally.
8. As a visitor, I want the language preference remembered, so that I do not have to re-select it.
9. As a visitor on mobile, I want a bottom tab bar and a slide-in menu, so that I can navigate one-handed.
10. As a visitor on desktop, I want a persistent sidebar that highlights the section I am in, so that I always know where I am.
11. As a desktop visitor, I want to collapse the sidebar, so that I get more reading space.
12. As a keyboard user, I want a "skip to content" link, visible focus rings, and the ability to close dialogs with Esc, so that I can use the site without a mouse.
13. As a visitor with motion sensitivity, I want animations to respect my system "reduce motion" setting and to be pausable, so that the site does not make me uncomfortable.
14. As a visitor, I want to switch between light and dark themes (defaulting to my system preference), so that reading is comfortable.
15. As a visitor, I want a short "About" in Amir's voice covering his belief in education, his learning path and interests, so that I understand his motivation.
16. As a visitor, I want his current roles stated clearly (Product Manager at TomanCash, Business School Manager at Academy Hamrah Aval, co-founder of Talentaz), so that I know what he does today.
17. As a visitor, I want skills grouped (Product & Strategy, Data & Experimentation, Education & Learning, Tools, Digital & Team), so that I can scan them quickly.
18. As a visitor, I want to turn the animated skills marquee on or off, so that I can read at my own pace.
19. As a visitor, I want a project list showing cover, title and role for each project, so that I can pick what interests me.
20. As a visitor, I want to filter projects by category (All, Product, Education, Startup, Business), so that I see relevant work only.
21. As a visitor, I want to scroll the project list horizontally with touch, mouse, keyboard, and previous/next buttons, so that it works on every device.
22. As a visitor, I want to open a project in a dialog with description, role, period, technologies/methods, results and links, so that I can read details without leaving the page.
23. As a visitor, I want Talentaz featured first with a "Live" link to https://my.talentaz.app, so that I can try the real product.
24. As a visitor, I want each project to display its results with numbers where they exist in the résumé, so that claims are verifiable and concrete.
25. As a visitor, I want a source-code link only when one exists, so that I never see a dead link.
26. As a visitor, I want a timeline of experience and education with dates, so that I can see his progression.
27. As a visitor, I want to see certifications and awards (e.g., 2nd place National Invention Competition, 2nd place PM Bootcamp), so that I can gauge credibility.
28. As a visitor, I want to see his volunteer work, so that I understand his values.
29. As a visitor, I want a contact band with his email, a one-click "copy email" with spoken confirmation for screen readers, and links to LinkedIn and Talentaz, so that I can reach him easily.
30. As a visitor, I want no phone number anywhere on the site (including the page source, metadata and PDF), so that his privacy is protected.
31. As a visitor sharing the link on LinkedIn/Telegram/WhatsApp, I want a proper preview image and title in the right language, so that the link looks professional.
32. As a visitor on a slow connection, I want the page to load quickly with optimized images and no layout shift, so that it feels fast.
33. As a search-engine user, I want correct titles, descriptions, canonical and hreflang tags, a sitemap and robots.txt, so that the site is discoverable in both languages.
34. As Amir, I want to add or edit a project by editing one typed data file, so that updating the portfolio takes minutes.
35. As Amir, I want fields that are empty (e.g., GitHub, project link) to be hidden automatically, so that I never publish placeholders.
36. As Amir, I want the site deployed automatically from GitHub to Vercel on every push, with preview URLs, so that I can iterate safely.
37. As Amir, I want the build to work without any external network fetch at build time (fonts bundled locally), so that it builds reliably from Iran.
38. As a reviewer (instructor), I want each required section (About, Skills, Projects, Contact, Responsive) clearly present and discoverable, so that I can grade the assignment.
39. As a reviewer, I want the repository README to explain structure, how to run, and how to add content, so that the code is seen as principled and extensible.
40. As a visitor, I want a "back to top" control and smooth anchor scrolling that doesn't hide section headings under fixed bars, so that navigation feels polished.

## Implementation Decisions

- **Framework:** Next.js (App Router, TypeScript, latest stable at project start — `npm view next version` showed 16.5.0 on 2026-12-04), React Server Components by default; client components only for interactive pieces (language/theme toggles, rail, dialog, copy-email, marquee, reveal-on-scroll).
- **Styling:** Tailwind CSS with design tokens mapped to CSS variables (see design system); logical properties for RTL; no component library.
- **i18n:** Two locales, Persian (default, `dir="rtl"`) and English (`dir="ltr"`), locale in the URL (Persian at root, English under `/en`), `hreflang` alternates, locale-aware metadata. Content is typed data per locale; UI strings in a dictionary. Number formatting by locale (Persian digits in `fa`). Dates formatted by locale; Gregorian shown in both, Jalali optional later.
- **Content model:** Typed `person`, `stats`, `skills` (groups → items), `projects` (id, categories, title/role/summary/results per locale, period, tags, optional `url`/`repo`, cover image, case-study fields), `experience`, `education`, `certifications`, `awards`. Optional fields hidden when absent.
- **Deep modules (candidate):** (a) a *content* module exposing one function to get all localized content for a locale; (b) a *project filtering* module (categories → visible projects); (c) a *locale* module (negotiate/resolve locale, direction, formatters). Everything else is presentational.
- **Navigation:** single page with section anchors + scroll-spy; sidebar (desktop), top bar + slide-in menu + bottom tab bar (mobile). Sidebar position follows text direction.
- **Projects UI:** horizontal scroll-snap rail with category filter, previous/next controls and native `<dialog>` for details; focus management and Esc handled.
- **Motion:** one easing curve, reveal-on-scroll via IntersectionObserver, hero entrance, optional skills marquee; all disabled for reduced-motion; a visible pause control.
- **Images:** `next/image`, WebP/AVIF, explicit sizes; asset list and naming in the image asset document; OG images per locale generated or static.
- **Fonts:** Vazirmatn (variable, OFL) bundled locally via `next/font/local` — no build-time network requests. Letter-spacing is 0 for Persian.
- **Privacy:** no phone number anywhere; résumé PDF published without phone.
- **SEO/Analytics:** metadata API, sitemap, robots, JSON-LD `Person`; analytics optional and off by default (Vercel Analytics or none).
- **Deploy:** GitHub → Vercel; environment-free (no secrets required for v1).
- **Contact:** `mailto:` and copy-to-clipboard in v1; no backend form.
- **Quality bar:** Lighthouse mobile ≥ 90 Performance, ≥ 95 Accessibility/SEO/Best-practices; WCAG AA contrast; works at 360px–1920px.

## Testing Decisions

- A good test checks external behavior only (what a visitor/dev can observe), never implementation details.
- Highest seam: the *content module* and *locale module* (pure logic): given a locale, returns correct direction, strings, formatted numbers; empty optional fields never leak into output; no entry contains a phone number pattern (a guard test over all content: regex for Iranian mobile numbers).
- Project filtering is tested through its public function.
- UI is verified by manual/browser checks at 360, 768, 1024, 1440 px in both languages and both themes, plus an automated accessibility check (axe or Lighthouse) and a Playwright smoke test (optional) for: language switch, project dialog open/close with Esc, copy-email.
- Prior art: none (greenfield). Do not test presentational components snapshot-style.

## Out of Scope

- CMS, database, authentication, admin panel, blog, comments.
- Contact form backend and email delivery.
- Case studies as separate long pages (v1 uses dialogs; separate pages are v2).
- Third-party analytics beyond optional Vercel Analytics.
- Jalali calendar rendering (v2).
- Any publication of phone number or private data.
- Copying text, images, logos or the portrait from the reference site.

## Further Notes

- Reference site analysis: see the reverse-engineering spec (structure, tokens, breakpoints, motion). Keep structure ideas (fixed sidebar, large tight hero + portrait, filterable rail, skills lanes, timeline, full-width contact band, 44px touch targets, reduced-motion) but use own palette/typography/content.
- Known unknowns to resolve in the grilling session: GitHub URL, domain name, city, public/confidential status of TomanCash details, whether the Talentaz screenshots can be shown, which photo will be used for the portrait, whether to include Medium/Behance-like profiles (none known).
- Resume metrics must be phrased exactly as in the résumé; add context (period, baseline) in case studies only if Amir confirms.
