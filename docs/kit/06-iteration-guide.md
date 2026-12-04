# 06 — ساخت از صفر در Cursor با این کیت، و بعد iteration

> هیچ نسخهٔ اولیه‌ای ساخته نشده؛ **Cursor از صفر می‌سازد** و این کیت «خوراک» آن است. نصب AI Hero و ponytail را خودت انجام داده‌ای؛ اینجا فقط **کجا چه فایلی** و **چگونه iteration**.

## ۱) راه‌اندازی (۱۵ دقیقه)
1. پوشهٔ پروژه + Git: `mkdir amir-portfolio; cd amir-portfolio; git init`.
2. کیت را کپی کن: `docs/kit/` (همهٔ فایل‌های ۰۰–۰۷ + `03-content.json` + `evidence/`). `templates/GLOSSARY.md` و `templates/AGENTS.md` → ریشهٔ ریپو.
3. اسکرین‌شات‌های مرجع (۴ عرض: ۱۴۴۰/۱۰۲۴/۷۶۸/۳۹۰ از https://mehrvarzuxui.ir — **https**، نسخهٔ http از ابزار من ۵۰۰ می‌داد) → `docs/reference/`.
4. تصاویر موقت: هرچه آماده نیست، پلیس‌هولدر خاکستری؛ `05-image-assets-and-prompts.md` را موازی اجرا کن (ساخت تصاویر لازم نیست منتظر کد بماند).
5. ریپو را روی GitHub بساز (`gh repo create` یا از سایت) — برای Vercel لازم است.

## ۲) کجا هر فایل در جریان AI Hero می‌نشیند
| گام AI Hero | فایل کیت که می‌دهی |
|---|---|
| `/setup-matt-pocock-skills` | – (فقط تنظیمات؛ پیشنهادهای `04b` گام ۲) |
| تحلیل مرجع (پرامپت آماده) | `01-reverse-engineering-spec.md` + `docs/reference/` |
| `/grill-with-docs` | `04a-PRD.md` (فرضیه) + `02-design-system.md` + `03-content.md` + `01` + `GLOSSARY.md` |
| `/prototype` (اختیاری) | `02` + `03-content.json` |
| `/to-spec` → `/to-tickets` | خروجی grilling (بدون فایل جدید) — برش پیشنهادی T1–T9 در `04b` |
| `/ponytail full` + `/implement Tn` | `AGENTS.md` + `02` + `03-content.json` + تصاویر از `05` |
| `/code-review` | – |

**قاعده:** هر پیام پیاده‌سازی با `/ponytail full` شروع می‌شود (خط اول پیام). پرامپت‌های کامل در `04b` گام ۸.

## ۳) حلقهٔ iteration (برای هر تیکت/تغییر)
```
1) هدف کوچک و دقیق  →  2) /ponytail full + /implement (یا پرامپت زیر)
→ 3) اجرا: npm run dev، مرورگر باز  →  4) چک‌لیست (بخش ۴)
→ 5) اگر مشکل: «اول شواهد، بعد رفع» (پرامپت بخش ۵)  →  6) commit کوچک
→ 7) هر چند تیکت: push → Preview Vercel → تست روی موبایل واقعی
```
- **commit کوچک و مکرر** (هر تیکت)؛ قبل از تغییرات بزرگ branch جدا؛ اگر Cursor خراب کرد `git restore` / `git revert`.
- **یک تغییر در هر پیام.** «Hero را بهتر کن» بد است؛ «فاصلهٔ تیتر و شعار را ۱۶px کن و line-height فارسی ۱٫۴۵» خوب است.
- هر چت جدید = کانتکست تازه: در صورت نیاز `/handoff` (AI Hero) یا خط «Read AGENTS.md and GLOSSARY.md first».

## ۴) چک‌لیست بازبینی (هر تیکت UI)
**عرض‌ها:** 360 · 390 · 768 · 1024 · 1440 · 1920 — **زبان:** fa(RTL)/en(LTR) — **تم:** روشن/تیره.
- [ ] هیچ اسکرول افقی ناخواسته (به‌جز ریل پروژه)
- [ ] سایدبار سمت درست (راست در fa، چپ در en)؛ آیکون‌های جهت‌دار آینه شده
- [ ] تیترهای فارسی: letter-spacing صفر، بدون بریدن حروف، نیم‌فاصله درست
- [ ] ارقام فارسی در fa
- [ ] فوکوس کیبورد: Tab روی همه، Esc بستن Dialog، پرش به محتوا
- [ ] `prefers-reduced-motion` (DevTools → Rendering → Emulate) انیمیشن را خاموش می‌کند
- [ ] کنسول بدون خطا/هشدار hydration
- [ ] هیچ شمارهٔ تلفن (جست‌وجوی `09` و `+98` در ریپو و در view-source)
- [ ] `npm run build` موفق، `npm run lint` تمیز
- [ ] Lighthouse (موبایل): Perf ≥ ۹۰ · A11y ≥ ۹۵ · SEO ≥ ۹۵ (از DevTools → Lighthouse)
- [ ] axe DevTools (افزونه) بدون «Critical/Serious»

## ۵) پرامپت‌های آمادهٔ iteration (همه با `/ponytail full` در خط اول)

**بازبینی بصری با مرجع**
```text
/ponytail full
Open http://localhost:3000 and compare the Hero with docs/reference screenshots at 1440 and 390 px. List concrete
differences in hierarchy, spacing and rhythm (not colors — we use our own palette). Propose max 5 changes ranked by
impact. Do not change code until I approve.
```
**رفع باگ با شواهد**
```text
/ponytail full
Bug: {describe, e.g. "tab bar covers the footer on iPhone"}. First reproduce it (screenshot or measurable DOM fact at a
named width). Then fix the root cause once. Show before/after. Don't touch unrelated files.
```
**RTL audit**
```text
/ponytail full
Audit the whole project for RTL problems: physical CSS properties (margin-left, left, text-align:left, translateX with
fixed sign), directional icons, letter-spacing on Persian, line-height, numbers. Fix each with logical properties.
Report a list of what changed and what you deliberately skipped.
```
**محتوا:** «`/ponytail full` — Replace the placeholder text in section X with the final copy from docs/kit/03-content.md (fa and en). Don't rephrase it.»
**عملکرد:**
```text
/ponytail full
Run a production build and report: largest images, JS size per route, any font or image request to an external origin.
Fix only the top 3 issues by impact. Use next/image sizes properly; no new dependencies.
```
**ریفکتور مرحله‌ای:** `/improve-codebase-architecture` (AI Hero) بعد از T6 و در پایان.
**بازبینی کد:** `/ponytail-review` (ponytail) یا `/code-review` (AI Hero).

## ۶) Deploy روی Vercel (و نکات ایران)
1. کد را به GitHub push کن. 2. vercel.com → Add New → Project → ریپو را import کن؛ Framework = Next.js (خودکار)؛ بدون متغیر محیطی لازم. 3. هر push روی `main` = deploy؛ هر branch/PR = Preview URL. 4. دامنهٔ سفارشی: Settings → Domains.
- 🌐 **ایران:** من دسترسی از داخل ایران را نمی‌توانم آزمایش کنم. ممکن است **GitHub/Vercel/npm/Google Fonts/ابزارهای AI** بدون VPN کند یا مسدود باشند → (الف) VPN هنگام push/deploy، (ب) فونت و تصاویر **لوکال** (در کیت همین فرض شده)، (ج) بعد از deploy، سایت را **بدون VPN** هم تست کن؛ اگر برای بازدیدکنندگان ایرانی کند بود، میزبان داخلی/CDN داخلی (مثلاً ArvanCloud یا Liara — اینها را من بررسی نکرده‌ام) گزینه است.
- `NEXT_TELEMETRY_DISABLED=1` اگر build در ایران به‌خاطر telemetry کند شد.
- بعد از deploy: Lighthouse روی URL واقعی؛ OG را با اشتراک در Telegram/LinkedIn تست کن؛ `/sitemap.xml` و `/robots.txt` را باز کن؛ `view-source` برای نبودن تلفن.

## ۷) (اختیاری) ابزار REA
دلیل لزوم نیست در `01` توضیح داده شد (REA برای باینری/Electron/APK است). اگر دوست داری امتحان کنی: `npx rea-agents setup` (Node ≥ 22.19، نسخهٔ pin‌نشده را می‌گیرد؛ اثر امنیتی را بسنج).
