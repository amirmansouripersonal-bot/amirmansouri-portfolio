# 01 — مهندسی معکوس طراحی mehrvarzuxui.ir (روش REA / followskills)

> **تاریخ بررسی:** ۴ دسامبر ۲۰۲۶ (۱۳ آذر ۱۴۰۵)، ساعت حدود ۱۹:۴۵ به وقت تهران.
> **هدف:** استخراج *زبان طراحی* و ساختار سایت مرجع برای ساخت پورتفولیوی امیر. **نه** کپی محتوا، عکس، لوگو یا متن.

---

## ۰) پیش‌نیاز مهم: followskills واقعاً چه چیزی است؟ (صادقانه)

صفحهٔ https://followskills.com/en/skills/reverse-engineer-anything را کامل خواندم (متن در `evidence/E06`) و `SKILL.md` اصلی را هم از GitHub گرفتم (`evidence/E05`).

| واقعیت | توضیح |
|---|---|
| این اسکیل چیست؟ | **REA = Reverse Engineer Anything** از مخزن `morluto/rea`؛ یک MCP server + اسکیل همراه برای تحلیل **باینری، Electron/ASAR، APK، .NET، firmware، HAR و مرورگر باز** (نه ابزار «کلون کردن UI یک وب‌سایت»). |
| وب‌سایت‌ها؟ | فقط «مرورگر باز متعلق به خود کاربر» را *passively* مشاهده می‌کند (`list_browser_targets`) و فایل‌های HAR را آفلاین بررسی می‌کند. تحلیل CSS/HTML یک سایت عمومی هدف اصلی‌اش نیست. |
| نصب | `npx rea-agents setup` (نیاز به Node ≥ 22.19). امتیاز FollowSkills: **۵۹/۱۰۰ «Recommended»** با «Evidence confidence: Low». هشدار: `npx -y rea-agents@latest` نسخهٔ pin‌نشده را اجرا می‌کند. |
| آنچه از آن **قابل استفاده** است | **روش‌شناسی**: (۱) هر نتیجه = *مشاهده (Observation) / استنباط (Inference) / نامعلوم (Unknown)* با **شناسهٔ مدرک (Evidence ID)**؛ (۲) اول چک‌لیست سؤال‌ها، بعد کمترین بررسی لازم، «summary-first»؛ (۳) ثبت «Finding ledger» با اطمینان و محدودیت پوشش؛ (۴) در پایان هر سؤال را «پاسخ‌داده‌شده / نیمه / حل‌نشده» علامت بزنی؛ (۵) هنگام ساخت: «رفتار مشاهده‌شده» را از «انتخاب‌های طراحی خودت» جدا کن. |

**تصمیم من:** MCP ی REA را برای این کار **لازم نیست** نصب کنی (سایت مرجع اصلاً باینری نیست و سایت ساده‌ای است). من **روش** آن را روی سایت اجرا کردم: HTML و CSS و JS را مستقیم گرفتم (curl)، هر یافته را با برچسب **[O] مشاهده**، **[I] استنباط**، **[U] نامعلوم** و شناسهٔ مدرک ثبت کردم. اگر خواستی REA را هم امتحان کنی، در `06-iteration-guide.md` بخش اختیاری هست.

### برچسب‌ها
- **[O]** = مستقیماً در فایل‌های دریافتی دیده شد (با شناسهٔ مدرک).
- **[I]** = از مشاهده‌ها نتیجه‌گیری شده (احتمالاً درست).
- **[U]** = نمی‌دانم / بررسی نشد.

### مدارک (Evidence)
| ID | فایل | منبع |
|---|---|---|
| E01 | `evidence/E01-mehrvarzuxui-home.html` | `GET https://mehrvarzuxui.ir/` (HTTP 200، ۹۲٬۳۳۸ بایت) |
| E02 | `evidence/E02-mehrvarzuxui-main.css` | `/_next/static/css/d0e51d4f36c4658d.css` (۳۸٬۳۸۶ بایت، minified) |
| E03 | `evidence/E03-mehrvarzuxui-structure.txt` | استخراج ساختار از E01 |
| E04 | `evidence/E04-hero-pattern.svg` | `/assets/hero-pattern.svg` |
| E11 | (در نشست، نه فایل) | `/_next/static/chunks/app/page-313051d6a04ed8d2.js` (۳۷ KB) — فقط شمارش API ها |
| E12 | (در نشست) | ابعاد تصاویر `/assets/*.webp` دانلودشده |

---

## ۱) دسترسی به سایت (Coverage)

- **[O]** `https://mehrvarzuxui.ir/` از جعبهٔ من با curl باز شد (۲۰۰).
- **[O]** `http://mehrvarzuxui.ir/` (بدون S) از جعبهٔ من **۵۰۰ Internal Server Error** با بدنهٔ خالی (سرور: Pingora) داد؛ حتی با User-Agent مرورگر. [U] علت (احتمالاً ریدایرکت/پیکربندی سرور). **لینک را با https باز کن.**
- **[O]** `robots.txt` و `sitemap.xml` → ۴۰۴. تگ‌های `og:*` و `twitter:*` در `<head>` **وجود ندارد**. فقط: viewport، theme-color `#f7f7f7`، description، title، favicon (webp).
- **محدودیت‌ها:** مرورگر واقعی نداشتم → **اسکرین‌شات بصری از کل صفحه نگرفتم** و رفتار JS را اجرا نکردم؛ فقط از کد استاتیک استنباط شد. صفحهٔ «جزئیات پروژه» (dialog) و محتوای داخل آن‌ها بررسی نشد. فونت واقعی رندرشده را ندیدم (فقط `font-family` را). فایل‌های JS را کامل نخواندم (فقط الگوها را شمردم).

---

## ۲) پشته و معماری فنی

| یافته | نوع | مدرک |
|---|---|---|
| ساخته‌شده با **Next.js App Router** (مسیرهای `/_next/static/chunks/app/page-*.js`، `main-app-*.js`، نشانگر `<!--$-->` برای Suspense) | O | E01 |
| **تک‌صفحه‌ای** (single page) با لنگرها: `#home #products #skills #experience #about #certificates #contact` | O | E01/E03 |
| یک فایل CSS سراسری با متغیرهای CSS (نه Tailwind؛ نام کلاس‌ها دست‌نویس مثل `.hero-layout`، `.project-button`) | O (نام کلاس‌ها) / I (CSS دستی یا CSS Modules که minify شده) | E02 |
| تصاویر همه `.webp` در `/assets/`، با `preload` برای تصاویر بالای صفحه (`fetchPriority=high` برای portrait) | O | E01 |
| آیکون‌ها با `mask-image` از SVG داخل CSS (کلاس `.icon` + `--icon:url(data:image/svg+xml…)`) — سبک stroke ۱.۸ گرد، شبیه Lucide | O (stroke 1.8, round) / I (Lucide) | E02 |
| زبان صفحه `lang="en"`، بدون `dir` (چپ‌به‌راست). **هیچ پشتیبانی RTL/فارسی ندارد** | O | E01 |
| JS: `IntersectionObserver` ×۵، `matchMedia` ×۲، `navigator.clipboard` ×۳، `dialog.showModal` ×۱، `requestAnimationFrame` ×۳، `pointermove` ×۱؛ `localStorage` ندارد | O (شمارش) / I (کاربردها: scroll-spy و reveal، کاهش حرکت، کپی ایمیل، مودال پروژه/گواهی، الگوی hero که با اشاره‌گر کمی حرکت می‌کند) | E11 |

---

## ۳) ساختار صفحه و بخش‌ها (Sections)

**چیدمان کلی [O]:** *سایدبار ثابت چپ* (عرض ۲۲۴px در دسکتاپ؛ ۱۸۸ زیر ۱۱۲۰؛ ۱۷۰ بین ۷۶۱–۹۰۰؛ قابل جمع شدن تا ۷۶px) + `main` با `margin-inline-start: var(--side-width)`، محتوا تا `max-width:1360px`.

| # | بخش (id) | محتوا و چیدمان [O] |
|---|---|---|
| 0 | **Sidebar** | لوگوی wordmark (۱۵۷×۲۷) که هنگام جمع‌شدن به monogram (۲۸×۲۸) تبدیل می‌شود، دکمهٔ toggle با شورون، ناوبری ۷ آیتم با آیکون (Home, Products, Skills, Experiences, About, Certificates, Contact)، ۴ آیکون شبکهٔ اجتماعی (LinkedIn, Medium, Behance, Dribbble)، دکمهٔ «My Resume» (پس‌زمینه ink). آیتم فعال: `aria-current` با پس‌زمینهٔ blue-soft |
| 1 | **Hero (`#home`)** | شبکهٔ دو ستونی: چپ = `h1` نام (تا ۶rem، وزن ۷۸۵) + شعار بزرگ «Making complexity feel simple.» + عنوان شغلی + خطوط تخصص با جداکنندهٔ `|` + لینک‌های تماس (تلفن، ایمیل، شهر) + دو دکمه (primary «View selected work»، secondary «My résumé»)؛ راست = **پرتره** با گوشهٔ بسیار گرد (`clamp(24px,4.2vw,63px)`)، نسبت ۵:۶٫۷، سایهٔ نرم، zoom ۱٫۰۳۵ در hover. پایین: **آمار** (`4+` سال تجربه، `15` پروژه). پس‌زمینه: `hero-pattern.svg` (الگوی آیکون‌های خطی کم‌رنگ) + دکمهٔ توقف/پخش حرکت |
| 2 | **Products (`#products`)** | تیتر «A selection of digital products.»؛ **فیلتر** (All/Mobile/Desktop/Research) + دکمه‌های قبلی/بعدی؛ **ریل افقی scroll-snap** با ۱۵ کارت. هر کارت: تصویر نسبت ۱٫۵۲ + عنوان + نقش‌ها؛ کلیک → `<dialog>` مودال جزئیات |
| 3 | **Skills (`#skills`)** | پنج گروه یا «لِین» (Product strategy، Tools، UX research، Interface design & systems، Delivery & collaboration)؛ چیپ‌های مهارت (border ۱px، radius ۷px)؛ ابزارها با لوگوی گرد؛ دکمهٔ «Show all skills» که **نوار متحرک marquee** (ترجمهٔ X بی‌نهایت، ۵۲ ثانیه، لین‌های زوج جهت معکوس، ماسک محو در دو لبه) را خاموش/روشن می‌کند |
| 4 | **Experience (`#experience`)** | ردیف‌های دو ستونی (۳۱٪ شرکت + لوگو | بقیه نقش‌ها)، **تایم‌لاین عمودی** با نقطهٔ آبی ۹px و حلقهٔ canvas دور آن، خط عمودی `#c2cde9` |
| 5 | **About (`#about`)** | گرید دو ستونه از کارت‌ها: «Profile» (تمام‌عرض)، «How I work»، «Education & languages»؛ هر تیتر با نقطهٔ آبی ۷px |
| 6 | **Certificates (`#certificates`)** | گرید ۲ ستونه (۱ ستونه زیر ۵۱۵px) از کارت‌های گواهی با لوگوی مربعی و رنگ اکسنت متفاوت برای هر issuer (`--issuer-accent/--issuer-tint`) و فلش؛ کلیک → dialog |
| 7 | **Contact (`#contact`)** | **نوار تمام‌عرض آبی** (`background: var(--blue)`، متن سفید) با تیتر «Let's talk product.»، ایمیل، تلفن، شهر، دکمهٔ «Copy email» (با `role=status` برای اعلام کپی)، فوتر با «Back to top» |
| – | **ناوبری موبایل** | زیر ۷۶۰px: هدر ثابت ۶۴px با همبرگر که پنل کشویی از راست باز می‌کند + **تب‌بار پایین** ۴ ستونه (Home, Products, Skills, Experiences) با `safe-area-inset` |

---

## ۴) توکن‌های بصری واقعی (Design tokens) [O — E02]

```css
:root{
  --canvas:#f7f8fa;  --paper:#fff;
  --ink:#24262b;     --secondary:#424751; --muted:#58616f;
  --blue:#2454d5;    --blue-dark:#1a43b4; --blue-soft:#eaf0ff;
  --line:#dce1e9;
  --side-width:224px;
  --gutter:clamp(24px,3.2vw,56px);
  --content-width:1360px;
  --ease:cubic-bezier(.16,1,.3,1);
  font-family:SF Pro,-apple-system,BlinkMacSystemFont,Segoe UI,system-ui,sans-serif;
}
```

- **رنگ‌های دیگر پرتکرار [O]:** حاشیهٔ کارت‌ها `#e5e9f1`/`#e2e7ef`، پس‌زمینهٔ تصویر کارت `#edf0f6`، hover ناوبری `#f2f5fd`، حاشیهٔ دکمه‌های فیلتر `#9cb3f0`، خط تایم‌لاین `#c2cde9`، اسکرول‌بار `#a8b9e3`، متن آیکون کنترل `#486391`. گرادیان نور در گوشهٔ بالا-چپ main: `radial-gradient(ellipse at top left,#4774e52e,#4774e510 38%,transparent 72%)` (۲۷rem × ۱۴rem).
- **فونت [O]:** فقط پشتهٔ سیستمی (`SF Pro` → Segoe UI …). **هیچ `@font-face` ندارد** [O]. → روی ویندوز عملاً Segoe UI رندر می‌شود [I].
- **تایپوگرافی [O]:** `h1` = `clamp(3rem,5.45vw,6rem)` وزن ۷۸۵ `line-height:.98` `letter-spacing:-.078em`؛ شعار = `clamp(1.55rem,2.9vw,2.95rem)` وزن ۶۰۰ ls `-.064em`؛ تیتر بخش `clamp(2.2rem,4.1vw,4.15rem)` وزن ۷۶۵ ls `-.065em` `text-wrap:balance`؛ بدنه ۰٫۹۲۵–۱٫۰۵rem؛ **وزن‌های غیرمعمول** (۵۲۰، ۵۷۰، ۶۲۰، ۶۵۰، ۶۸۰، ۷۳۵، ۷۸۵ → فونت متغیر/سیستمی) [O]. 
- **شعاع‌ها [O]:** دکمه‌ها/چیپ‌ها ۷–۹px؛ کارت پروژه ۲۳px (۱۷px موبایل) و تصویرش ۱۵px؛ کارت About ۱۹px؛ کارت گواهی ۱۶px؛ پرتره `clamp(24px,4.2vw,63px)`؛ نقطه‌ها ۵۰٪.
- **سایه‌ها [O]:** خیلی ملایم، رنگ آبی-خاکستری با آلفای بسیار کم: `0 6px 14px #18284409` (کارت)، hover `0 9px 22px #18284416`، پرتره `0 10px 35px #16203313`، دکمهٔ primary hover `0 6px 18px #2454d53c`.
- **فاصله‌ها [O]:** فاصلهٔ بین بخش‌ها `clamp(69px,8.2vw,126px)`؛ gutter `clamp(24px,3.2vw,56px)` (موبایل `clamp(16px,5vw,32px)`)؛ حداقل ارتفاع هدف لمس **۴۴px** برای دکمه‌ها؛ دکمهٔ primary ۴۸px؛ گرید About gap ۱۵px؛ گرید گواهی gap ۱۴px؛ ریل پروژه gap ۱۶px.

---

## ۵) نقاط شکست (Breakpoints) [O — E02]

| شرط | تغییر |
|---|---|
| `min-width:1121px` | hero با `align-items:stretch`؛ پرتره کل ارتفاع ستون را پر می‌کند (`object-position:center 35%`) |
| `max-width:1120px` | عرض سایدبار ۱۸۸px، اندازهٔ h1 کمتر |
| `761–900px` | سایدبار ۱۷۰px؛ کارت پروژه ۵۳٪ عرض؛ تایم‌لاین ۳۵٪/۶۵٪ |
| `max-width:760px` | **سایدبار → هدر بالا + منوی کشویی + تب‌بار پایین**؛ gutter کوچک‌تر |
| `max-width:515px` | کارت پروژه ۸۶٪ عرض؛ تایم‌لاین و گواهی‌ها تک‌ستونه؛ آمار فشرده‌تر |
| `hover:hover` | افکت‌های hover فقط روی دستگاه‌های دارای hover |
| `prefers-reduced-motion` (no-preference / reduce) | همهٔ انیمیشن‌ها فقط در حالت no-preference؛ در reduce مدت‌ها ۰٫۰۱ms و transform خاموش |

---

## ۶) حرکت و انیمیشن [O — E02]

- **منحنی:** `--ease: cubic-bezier(.16,1,.3,1)` (easeOutExpo-like) برای تقریباً همهٔ transitionها؛ مدت‌ها: ۰٫۲ثانیه (رنگ)، ۰٫۲۴–۰٫۲۶ (بالا رفتن کارت)، ۰٫۳۲ (عرض سایدبار)، ۰٫۵۵ (zoom تصویر)، ۰٫۶۵ (zoom پرتره).
- `@keyframes hero-enter`: opacity ۰→۱ و `translateY(13px)→0`، ۰٫۶۸ثانیه، با `--delay` پلکانی (کلاس `.enter`).
- `.reveal`: ورود هنگام اسکرول (opacity + translate۳d با `--reveal-x/-y`؛ ۱۴px پیش‌فرض، ۲۰px برای گرید پروژه، ±۱۲px افقی برای لین‌های مهارت).
- `@keyframes slide-skills`: `translateX(-50%)` خطی بی‌نهایت (۵۲s) روی نوار مهارت‌ها؛ با hover/focus مکث می‌کند.
- `@keyframes dialog-in`: opacity + `translateY(9px) scale(.986)` ← ۰٫۲۵s.
- hover کارت پروژه: `translateY(-3px)`، تصویر `scale(1.045)`، برچسب «View project» از پایین-راست ظاهر می‌شود؛ active: `scale(.99)`.
- hover آیکون ابزارها: `translateY(-3px)`. دکمه‌ها active: `scale(.96–.98)`.
- **دسترس‌پذیری [O]:** لینک «Skip to content»، دکمهٔ توقف حرکت hero، دکمهٔ خاموش‌کردن marquee، `aria-current`، `focus-visible` با outline، `role=status` برای کپی ایمیل، `scroll-padding-bottom` برای تب‌بار.

---

## ۷) تصاویر و دارایی‌ها [O — E12]

| دارایی | ابعاد واقعی | توضیح |
|---|---|---|
| `portrait.webp` | ۵۵۵×۶۸۲ | پرتره، **پس‌زمینهٔ آبی تخت** (کات‌اوت شده روی آبی روشن `#3b73ff`-مانند [I])، لباس مشکی، عینک آفتابی؛ بُرش از زیر سینه |
| پوسترهای پروژه | مثلاً ۸۴۵×۵۵۵ (Beatify)، ۸۰۸×۶۳۲ (Veyra) | هر کدام یک **کاور طراحی‌شدهٔ شبیه تصویر Dribbble/Behance** (mockup روی پس‌زمینهٔ تیره/روشن) با گوشه‌های گرد شده در خود تصویر |
| `credential-*.webp` | ۲۰۰×۲۰۰ | لوگوی صادرکننده، مربعی |
| لوگوی شرکت‌ها | مثلاً ۱۱۲×۱۳۰ | برای تایم‌لاین |
| `brand.webp` / `monogram.webp` | ۳۱۴×۵۳ / ۵۶×۵۶ | wordmark / مونوگرام (ایکون tab هم همین) |
| `hero-pattern.svg` | ۱۲۰۰×۶۲۰ | **SVG دست‌ساز** از آیکون‌های خطی (stroke `#3f67c7` ۱٫۵۵، opacity ۰٫۲۴–۰٫۳۱) — خود کد در E04 |

---

## ۸) آنچه از سایت مرجع **باید یاد گرفت** (نه کپی کرد)

1. **سایدبار ثابت + تک‌صفحه‌ای + لنگر**: ناوبری همیشه در دسترس؛ در موبایل به تب‌بار پایین (الگوی اپ) تبدیل می‌شود.
2. **تیتر خیلی بزرگ و فشرده + شعار ۱ جمله‌ای** در Hero + پرتره با گوشه‌های خیلی گرد = اولین برداشت قوی.
3. **ریل افقی پروژه با فیلتر و مودال جزئیات** (کارت = تصویر + عنوان + نقش‌ها).
4. **مهارت‌ها گروه‌بندی‌شده در «لین»‌ها** + marquee اختیاری با توقف.
5. **تایم‌لاین تجربه** با لوگو.
6. **نوار تماس تمام‌عرض رنگی** + «کپی ایمیل».
7. **کیفیت جزئی**: ease یکسان، سایه‌های بسیار ملایم، هدف لمس ۴۴px، احترام به reduced-motion.

### نقاط ضعف سایت مرجع که برای امیر باید **اصلاح** شود
- بدون RTL/فارسی؛ `letter-spacing` منفی (که **حروف فارسی را از هم جدا می‌کند** و باید برای فارسی صفر باشد).
- بدون `og:image`/OG، robots، sitemap.
- شمارهٔ تلفن عمومی منتشر شده (امیر نمی‌خواهد).
- فونت سیستمی؛ برای فارسی باید فونت واقعی (Vazirmatn) بارگذاری شود.

---

## ۹) Finding Ledger (چک‌لیست REA)

| # | سؤال | وضعیت | یافته/مدرک | نامعلوم |
|---|---|---|---|---|
| Q1 | پشتهٔ فنی؟ | پاسخ‌داده‌شده | Next App Router، تک‌صفحه، CSS دستی (E01, E02) | آیا TypeScript/Tailwind/CSS Modules استفاده شده؟ |
| Q2 | بخش‌ها و چیدمان؟ | پاسخ‌داده‌شده | ۷ بخش + سایدبار (E03) | محتوای dialogها |
| Q3 | توکن‌ها (رنگ/فاصله/شعاع/سایه)؟ | پاسخ‌داده‌شده | بخش ۴ (E02) | – |
| Q4 | فونت؟ | **نیمه** | پشتهٔ سیستمی؛ بدون @font-face | فونت دقیق رندرشده روی دستگاه طراح |
| Q5 | Breakpoints؟ | پاسخ‌داده‌شده | بخش ۵ (E02) | – |
| Q6 | انیمیشن‌ها؟ | پاسخ‌داده‌شده (CSS) / **نیمه** (JS) | بخش ۶ (E02, E11 شمارش) | منطق دقیق JS: scroll-spy، پارالاکس hero |
| Q7 | ظاهر بصری واقعی (اسکرین‌شات)؟ | **حل‌نشده** | بدون مرورگر | طراحی نهایی را باید با چشم در مرورگر ببینی — توصیه می‌کنم Cursor browser یا DevTools را باز کنی |
| Q8 | SEO/OG؟ | پاسخ‌داده‌شده | ندارد (E01) | – |
| Q9 | عملکرد/Lighthouse؟ | **حل‌نشده** | اندازه‌گیری نشد | – |

---

## ۱۰) تکلیف بعدی برای تو (در Cursor)

با مرورگر داخلی Cursor یا Chrome سایت را باز کن و ۴ اسکرین‌شات (دسکتاپ ۱۴۴۰، لپ‌تاپ ۱۰۲۴، تبلت ۷۶۸، موبایل ۳۹۰) بگیر و در `docs/reference/` پروژه بگذار؛ بعد این فایل + اسکرین‌شات‌ها را با پرامپت «Reference analysis» در `04b-aihero-prompts.md` به Cursor بده.
