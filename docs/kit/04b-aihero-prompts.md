# 04b — مسیر کار با اسکیل‌های AI Hero (Matt Pocock) — قدم‌به‌قدم، با پرامپت

> **همه‌چیز از منابع واقعی بررسی شد (۴ دسامبر ۲۰۲۶):**
> - صفحهٔ اسکیل‌ها: https://www.aihero.dev/skills (دستور نصب + اسکیل‌های ویژه: `/grill-me`, `/grill-with-docs`, `/domain-model`, `/to-prd`, `/to-issues`, `/tdd`, `/triage`)
> - مخزن: https://github.com/mattpocock/skills (README + `skills/*/SKILL.md`؛ آخرین push همان روز؛ بیش از ۳۳۹ هزار ستاره)
> - نسخهٔ خواندهشده از SKILL.md ها در `evidence/E10-mattpocock-skill-files/`.

## ⚠ نکتهٔ مهم دربارهٔ نام‌ها (drift)
مخزن مرتب تغییر می‌کند (طبق پست mdias.info، بین ۲۸ آوریل تا ۷ مه ۲۰۲۶ ری‌نیم‌های بزرگ شد). امروز:

| نام در صفحهٔ aihero.dev/skills | نام در `main` مخزن GitHub (README امروز) |
|---|---|
| `/to-prd` | **`/to-spec`** |
| `/to-issues` | **`/to-tickets`** |
| `/domain-model` | **`domain-modeling`** (و درون `/grill-with-docs`) |
| `write-a-prd`، `prd-to-plan` (قدیمی) | حذف/جایگزین‌شده |

→ **هرچه نصب‌کننده (`npx skills`) در لیست نشان داد همان را استفاده کن**؛ پرامپت‌های پایین نام‌های `main` را دارند و کنارشان معادل قدیمی آمده. اگر ندانستی کدام جریان مناسب است، بنویس: `/ask-matt` (router خود مخزن).

---

## جریان پیشنهادی برای این پروژه (تک‌نفره، از صفر، Cursor، ponytail)

```
setup-matt-pocock-skills (یک‌بار)
   → grill-with-docs   (هم‌راستا شدن + GLOSSARY.md + ADR)
   → [prototype]       (اختیاری: ۳ ورژن UI برای Hero/Rail)
   → to-spec           (= PRD)
   → to-tickets        (برش tracer-bullet)
   → /ponytail full + implement  (هر تیکت؛ سازنده)
   → code-review       (بررسی دو‌محوره: استاندارد + مطابقت با spec)
   ↻ diagnosing-bugs هر وقت باگ سخت بود · retro/improve-codebase-architecture در پایان
```
(زنجیرهٔ رسمی خود مؤلف: `grill-with-docs → to-prd → to-issues → implement → code-review`؛ از docs/engineering/to-prd.md.)

### اسکیل‌هایی که **توصیه می‌کنم** و دلیل
| اسکیل | توصیه | چرا (برای این پروژه) |
|---|---|---|
| `setup-matt-pocock-skills` | ✅ حتماً (یک‌بار) | پیکربندی issue tracker/برچسب‌ها/محل GLOSSARY؛ بقیهٔ اسکیل‌های engineering بدون آن کار نمی‌کنند |
| `grill-with-docs` | ✅ حتماً | سؤال‌پرسی بی‌رحمانه تا هر شاخهٔ تصمیم روشن شود + ساخت `GLOSSARY.md` و ADR |
| `to-spec` (=`to-prd`) | ✅ | تبدیل نتیجهٔ grilling به PRD (بدون مصاحبهٔ مجدد) و انتشار در tracker |
| `to-tickets` (=`to-issues`) | ✅ | تکه‌تکه کردن به تیکت‌های عمودی؛ هر تیکت قابل دمو |
| `implement` | ✅ (نه `implement-spec`) | `implement-spec` از **subagent** استفاده می‌کند و ponytail در Cursor به subagent ها تزریق **نمی‌شود** (طبق docs/cursor-hooks.md) |
| `code-review` | ✅ | `implement` خودش آخر کار صدایش می‌زند |
| `prototype` | ⭕ اختیاری | برای «چند ورژن UI از Hero/Rail روی یک route» |
| `tdd` | ⭕ فقط منطق خالص | پورتفولیو UI-محور است؛ `tdd` برای ماژول‌های content/locale/filter مناسب است. خود README `tdd` اعتراف می‌کند برای glue/CRUD بی‌فایده است (issue #746) |
| `diagnosing-bugs` | ⭕ وقتی باگ سخت شد | حلقهٔ فیدبک → کوچک‌سازی → فرضیه → رفع → تست رگرسیون |
| `improve-codebase-architecture` / `retro` | ⭕ پایان | بازنگری معماری |
| `triage`, `wayfinder`, `implement-spec`, `wizard`, `teach` … | ❌ لازم نیست | پروژه کوچک و تک‌نفره است |
| `grill-me` | ⭕ | همان grilling برای غیرکد (مثلاً متن About و روایت پروژه‌ها) |

---

## گام ۰–۱ — آماده‌سازی (کوتاه؛ نصب را خودت انجام می‌دهی)
- کیت را در پروژه کپی کن: `docs/kit/` ؛ `templates/GLOSSARY.md` و `templates/AGENTS.md` را به ریشهٔ ریپو ببر (seed برای `grill-with-docs`).
- AI Hero نصب است (دستور رسمی: `npx skills@latest add mattpocock/skills -a cursor`؛ حتماً `setup-matt-pocock-skills` هم باشد). `ponytail` هم نصب است → جزئیات در `07`.
- 🌐 ایران: اگر `npx` از npm/GitHub timeout داد، VPN.

## گام ۲ — `/setup-matt-pocock-skills` (یک‌بار برای ریپو؛ ریپو خالی/تازه)
اجرا کن؛ سه سؤال می‌پرسد (از SKILL.md). پیشنهاد جواب برای تو:
- **Issue tracker:** اگر ریپو روی GitHub است → GitHub (نیازمند `gh` CLI و `gh auth login`)؛ اگر نمی‌خواهی درگیر شوی → **Local markdown** (فایل‌ها در `.scratch/<feature>/`) — **برای تو (ایران/تک‌نفره) ساده‌تر است**.
- **Triage labels:** اگر `triage` را نصب نکردی، این بخش رد می‌شود.
- **Domain docs:** single context (پیش‌فرض). خروجی: `docs/agents/*.md` و بخش `## Agent skills` در `AGENTS.md`.

```
/setup-matt-pocock-skills
```

## گام ۳ — تحلیل مرجع (برای Cursor؛ پرامپت خودم، نه AI Hero)
قبل از grilling، مرجع را به Cursor بشناسان. اسکرین‌شات‌ها را در `docs/reference/` گذاشته باشی.

```text
Read docs/kit/01-reverse-engineering-spec.md and the screenshots in docs/reference/.
Do NOT build anything. Using the same method (label every claim [Observation]/[Inference]/[Unknown] with evidence),
verify the document against the screenshots, list anything that contradicts it, and list design ideas worth adapting
for an RTL Persian-first portfolio. Output a short markdown note to docs/reference/NOTES.md (max 60 lines).
```

## گام ۴ — `/grill-with-docs` (مهم‌ترین گام)
منبع: README → «#1: The Agent Didn't Do What I Want». نحوهٔ کار (از `grilling/SKILL.md`): دور به دور سؤال می‌پرسد، هر سؤال با پاسخ پیشنهادیِ خودش (➡️)؛ تو فقط «بله/تغییر» می‌گویی. پاسخ‌ها را کوتاه بده.

```text
/grill-with-docs

I want to build my personal portfolio (Next.js, bilingual fa/en, RTL-first). Context files (read them before asking anything):
- docs/kit/04a-PRD.md  (draft requirements; treat as a hypothesis to stress-test)
- docs/kit/02-design-system.md
- docs/kit/03-content.md
- docs/kit/01-reverse-engineering-spec.md
- GLOSSARY.md, AGENTS.md
- the repo state (greenfield: nothing is built yet; do not scaffold anything during this session)

Grill me on: audience (recruiters vs course instructor), what makes this portfolio memorable, how product-management
case studies should be shown without GitHub repos, what to do about confidential TomanCash details, i18n routing and
RTL edge cases, the open items listed in "Further Notes", scope for v1 vs v2, and how we will know it's done.
Prefer recommending answers; ask in rounds; update GLOSSARY.md and write ADRs only for hard-to-reverse decisions.
Ask questions in English, and I'll answer in Persian or English.
```

**انتظار خروجی:** `GLOSSARY.md` به‌روز، چند ADR در `docs/adr/`. اگر جلسه طولانی شد، `handoff` (اسکیل productivity) برای ادامه در چت تازه.

## گام ۵ (اختیاری) — `/prototype` برای ظاهر
منبع: `skills/engineering/prototype/SKILL.md` — شاخهٔ UI: «چند تنوع بسیار متفاوت UI روی یک route».

```text
/prototype

Question: "What should the Hero + Project Rail look like?" Branch: UI.
Build 3 radically different variations of the Hero (name/tagline/portrait/stats) and the Project Rail, toggleable from
one throwaway route (e.g. /prototype/hero). Use docs/kit/02-design-system.md tokens, real content from docs/kit/03-content.json,
RTL fa layout first. Mark clearly as throwaway. Placeholder portrait = gray shape. I will pick one and we delete the rest.
```
> بعد از انتخاب، تصمیم را در ADR/spec ثبت کن و پروتوتایپ را پاک کن.

## گام ۶ — `/to-spec` (= PRD رسمی)
منبع: `docs/engineering/to-prd.md` و `skills/engineering/to-spec/SKILL.md` — مصاحبه نمی‌کند؛ فقط از گفتگو می‌سازد، **seam‌های تست را به تو نشان می‌دهد** و تأیید می‌گیرد، بعد در tracker منتشر می‌کند.

```text
/to-spec
Synthesize our grilling session into the spec for the portfolio. Use GLOSSARY.md vocabulary. Propose the test seams
(prefer a single high seam: content+locale modules) and ask me to confirm before publishing.
```
(اگر نسخهٔ قدیمی نصب شده: `/to-prd`.)

## گام ۷ — `/to-tickets` (= `/to-issues`)
منبع: `skills/engineering/to-tickets/SKILL.md` — برش **tracer-bullet عمودی**، با «blocked by». حتماً granularity را بپرسد.

```text
/to-tickets
Break the spec into tracer-bullet tickets. Prefactor first. Each ticket must be demoable in a browser at 360px and
1440px in both fa and en. Show me the list with "blocked by" before publishing.
```

**برش پیشنهادی من برای مقایسه (اگر Cursor چیز متفاوتی داد، بحث کن):**
1. **T1 Foundation:** پروژه، TS/Tailwind/lint، توکن‌ها، فونت لوکال، `fa`/`en` + `dir`، تم روشن/تیره، صفحهٔ خالی با Hero ساده و تعویض زبان.
2. **T2 Content + Shell:** ماژول content تایپ‌شده + محتوای واقعی، سایدبار/تب‌بار، اسکرول‌اسپای، پرش به محتوا.
3. **T3 Hero + Stats + About.**
4. **T4 Projects:** Rail + فیلتر + Dialog + Talentaz شاخص.
5. **T5 Skills (lanes) + marquee اختیاری.**
6. **T6 Experience timeline + Certificates/Awards.**
7. **T7 Contact band + copy email + footer.**
8. **T8 SEO/OG/favicon/sitemap/robots + تصاویر نهایی.**
9. **T9 a11y/perf pass + README + Vercel deploy.**

## گام ۸ — پیاده‌سازی با **ponytail full** + `/implement`
> نصب ponytail و منطق ترکیب: `07-ponytail-cursor-windows.md`. **قانون:** پیام باید **با** `/ponytail full` **شروع** شود (طبق کد hook با regex `^[/@$]ponytail` روی ابتدای پیام کار می‌کند؛ خط اول، قبل از هر چیز دیگر).

`implement` (از `SKILL.md`): تیکت را می‌گیرد، `tdd` را «در صورت امکان» روی seam های توافق‌شده صدا می‌زند، typecheck/تست مرتب، commit، سپس `code-review`.

```text
/ponytail full
/implement T1

Implement ticket T1 from the tracker (local .scratch or GitHub). Constraints:
- Follow GLOSSARY.md vocabulary, AGENTS.md hard rules, docs/kit/02-design-system.md tokens.
- Persian: letter-spacing 0, line-height >= 1.8, logical CSS properties; Vazirmatn bundled via next/font/local.
- Use tdd only for pure logic at the agreed seams (content/locale/filter). No tests for presentational components.
- Smallest complete change; no speculative abstractions. End with what you skipped and any risk.
- When done: run typecheck, lint, build; start dev server; tell me exactly what to look at in the browser.
```
برای تیکت‌های بعدی فقط `T1` را عوض کن (`/ponytail full` را هر چت جدید خط اول بگذار؛ در چت ادامه‌دار لازم نیست ولی ضرری ندارد).

**هر تیکت UI با این بازبینی بسته شود** (بعد از `implement`):
```text
/ponytail full
Open the dev server in the browser and verify ticket T{n} at 360, 768, 1024, 1440 px in fa (RTL) and en (LTR), light and dark.
List visual bugs with screenshots/DOM evidence first, then fix only those. Do not refactor unrelated code.
```

## گام ۹ — `/code-review`
`implement` خودش صدا می‌زند؛ دستی هم می‌شود. منبع: `skills/engineering/code-review/SKILL.md` — دو محور: **Standards** (استانداردهای ریپو + بوی کد) و **Spec** (وفاداری به spec)، با sub‌agent موازی.
```text
/code-review
Review the diff since the start of ticket T{n}: standards (AGENTS.md, a11y, RTL rules) and spec fidelity. Report only
real problems; no style nitpicks.
```
> ⚠ چون `code-review` sub‌agent دارد، ponytail روی آن‌ها اعمال نمی‌شود؛ مشکلی نیست (بازبینی است نه نوشتن کد). ponytail خودش هم `/ponytail-review` دارد (در `07`).

## گام ۱۰ — وقتی باگ سخت بود: `diagnosing-bugs`
```text
/ponytail full
Use diagnosing-bugs: {symptom, e.g. "sidebar overlaps content in RTL between 761 and 900px"}. Build a feedback loop that
reproduces it first (screenshot or test), minimise, hypothesise, instrument, fix at root, add a regression check.
```

## گام ۱۱ — پایان پروژه
- `/improve-codebase-architecture` (گزارش HTML از فرصت‌های «ماژول عمیق»)
- `/retro` (پیشنهاد بهبود محیط کار agent)
- `/ponytail-audit` (بازبینی کل ریپو؛ ponytail)

## خطاهای رایج
| مشکل | راه‌حل |
|---|---|
| `to-spec` می‌گوید tracker تنظیم نشده | `/setup-matt-pocock-skills` را اجرا کن |
| اسکیل‌ها دوبار نصب شده | یکی از دو روش (plugin یا skills.sh) را حذف کن |
| گم شدن زمینه در چت طولانی | `/handoff` سپس چت جدید |
| agent جواب‌ها را بلند و بی‌ربط می‌دهد | `GLOSSARY.md` را غنی‌تر کن؛ دوباره `/grill-with-docs` |
