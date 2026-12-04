# 05 — فهرست تصاویر، عکس‌های شخصی مورد نیاز، و پرامپت تولید هر تصویر

> برای تولید در ابزار دلخواه خودت (ChatGPT/DALL·E، Gemini، Midjourney، Flux، Ideogram، Figma AI و …). در ایران بعضی ابزارها به VPN نیاز دارند یا در دسترس نیستند؛ من هیچ تصویری تولید نکرده‌ام (ابزار ندارم تا عکس *خودت* را ببینم). هر پرامپت طوری نوشته شده که به‌تنهایی کار کند.
> **قانون طلایی:** *متن (به‌خصوص فارسی) را داخل تصویر هوش مصنوعی نساز.* مدل‌ها فارسی را خراب می‌نویسند. تصویر را **بدون متن** بساز و متن را در Figma/Canva/کد اضافه کن (فونت Vazirmatn).
> **قانون برند:** لوگوی واقعی TomanCash، همراه اول، دانشگاه شهید بهشتی، تلنتاز را با AI «نساز» (غلط درمی‌آید و ریسک حقوقی دارد). از لوگوی رسمی با اجازه یا فقط عنصر مفهومی استفاده کن.

---

## ۰) سبک بصری یکپارچه (Style Block) — **در ابتدای همهٔ پرامپت‌ها paste کن**

```text
STYLE BLOCK (paste at the start of every image prompt):
Modern editorial flat illustration with subtle paper grain and soft long shadows. Warm cream background (#F7F4EC).
Palette limited to: deep ink navy (#1E2230), indigo (#3A47D5), soft lavender (#ECEEFF), warm amber (#F2A541),
teal (#0F7A6B), white. Clean geometric shapes, rounded corners, thin 2px ink outlines on some elements, generous
negative space, calm and precise mood, educational + product-design feeling. No text, no letters, no numbers, no
logos, no watermarks. No photorealistic faces. High quality, crisp edges, vector-like.
```
**NEGATIVE (برای ابزارهایی که دارند):** `text, letters, watermark, logo, photo-realistic human face, extra fingers, clutter, neon, gradient mesh, glossy 3D, dark vignette`.

**برای یکدست ماندن:** اولین تصویر خوب را انتخاب کن و در بقیه به‌عنوان *style reference* بده (Midjourney: `--sref <url>`؛ ChatGPT/Gemini: عکس را ضمیمه کن و بنویس «Match the style of the attached image exactly»).

---

## ۱) جدول کل تصاویر

| # | فایل (در `public/`) | کاربرد | نسبت / اندازهٔ خروجی (px) | فرمت | منبع |
|---|---|---|---|---|---|
| 1 | `images/portrait/hero.webp` | Hero | **4:5** — 1000×1250 (مستر ۲۰۰۰×۲۵۰۰) | WebP (≈۱۲۰KB) | **عکس خودت** + استایل (بخش ۲) |
| 2 | `images/portrait/about.webp` | About | **1:1** — 900×900 | WebP | عکس خودت (B) |
| 3 | `images/portrait/avatar.png` | آواتار/متا | 1:1 — 512×512 | PNG | عکس خودت (D) |
| 4 | `images/hero/pattern.svg` | پس‌زمینهٔ Hero | 1200×620 | SVG (کد) | تولید با Cursor (بخش ۳) |
| 5 | `images/projects/talentaz.webp` | کاور پروژه | **3:2** — 1200×800 | WebP | اسکرین‌شات واقعی + پس‌زمینهٔ AI |
| 6 | `images/projects/tomancash.webp` | کاور پروژه | 3:2 — 1200×800 | WebP | AI + کامپوزیت |
| 7 | `images/projects/hamrah-academy.webp` | کاور پروژه | 3:2 — 1200×800 | WebP | AI |
| 8 | `images/projects/pm-bootcamp.webp` | کاور پروژه | 3:2 — 1200×800 | WebP | AI |
| 9 | `images/projects/sbu-program.webp` | کاور پروژه | 3:2 — 1200×800 | WebP | AI |
| 10 | `images/projects/amirebazar.webp` | کاور پروژه | 3:2 — 1200×800 | WebP | AI (+ اسکرین‌شات سایت‌های واقعی اگر داری) |
| 11 | `images/projects/talentaz-shot-{1..3}.webp` | داخل Dialog | 16:10 — 1600×1000 | WebP | اسکرین‌شات واقعی اپ |
| 12 | `og/og-fa.png`, `og/og-en.png` | پیش‌نمایش اشتراک | **1.91:1** — 1200×630 | PNG ≤ 300KB | AI پس‌زمینه + متن در Figma |
| 13 | `app/icon.svg` + `app/favicon.ico` + `app/apple-icon.png` + `icon-192.png` / `icon-512.png` | فاویکون | SVG؛ ICO 16/32/48؛ 180؛ 192؛ 512 | SVG/ICO/PNG | طراحی در Figma یا AI + بازترسیم |
| 14 | `images/misc/404.svg` | صفحهٔ ۴۰۴ (اختیاری) | 800×600 | SVG/WebP | AI |
| 15 | `images/misc/contact-band.svg` | الگوی نوار تماس (اختیاری) | 1600×400 | SVG | کد |
| 16 | `resume/amir-mansouri-resume-{en,fa}.pdf` | دانلود رزومه | A4 | PDF | **بدون شمارهٔ تلفن** |

**نام‌گذاری و alt:** حروف کوچک، خط‌تیره. alt فارسی/انگلیسی در `03-content.md` بخش ۹. بهینه‌سازی: Squoosh یا `sharp` (کیفیت WebP ≈ 80).
**آسان‌ترین مسیر:** اگر زمان کم است فقط 1, 3, 5–10, 12, 13 را بساز؛ بقیه اختیاری‌اند.

---

## ۲) عکس‌های شخصی که **تو باید بدهی** (مهم‌ترین بخش)

### ۲.۱ چه عکس‌هایی؟
| کد | عکس | کاربرد | تعداد |
|---|---|---|---|
| **A** | **پرتره اصلی** (نیم‌تنه، سه‌رخ ملایم) | Hero + پایهٔ استایل‌ها | ۳–۵ شات از یک جلسه (انتخاب بهترین) |
| **B** | نیم‌تنه، **لبخند طبیعی**، حالت صمیمی‌تر | About | ۲–۳ |
| **C** | *(اختیاری)* در حال تدریس / ارائه / ورکشاپ، افقی | About یا کاور پروژهٔ آموزشی | ۱–۲ |
| **D** | **رو‌به‌رو، خنثی** (مثل عکس پرسنلی) | آواتار، فاویکون، OG | ۱–۲ |
| **E** | *(فقط اگر می‌خواهی AI شبیه‌ترین نتیجه را بدهد)* مجموعهٔ مرجع: ۶–۱۰ عکس از زوایای مختلف | مرجع هویت برای مدل | ۶–۱۰ |

### ۲.۲ مشخصات فنی هر عکس (چک‌لیست)
| ویژگی | مشخصات دقیق |
|---|---|
| **قاب** | پرتره عمودی. برای A: از **بالای سر با کمی فضا (~۱۰٪)** تا **زیر سینه/بالای کمر**. صورت حدود ۲۵–۳۵٪ ارتفاع کادر. فضای خالی کنار سر (برای بُرش ۴:۵ و ۱:۱) |
| **زاویه** | A: بدن ~۳۰–۴۵° چرخیده، **سر و نگاه به دوربین** (یا کمی خارج از دوربین به سمت «محتوا»). دوربین **هم‌سطح چشم** (نه از پایین/بالا). برای RTL فارسی، پرتره در سایت سمت **چپ متن** می‌نشیند؛ پس بهتر است **نگاه/چرخش به سمت راست تصویر (یعنی به سمت متن)** باشد — دو حالت (چپ/راست) را بگیر تا بتوانی آینه کنی (عکس را آینه نکن اگر متن/لوگو دارد) |
| **نور** | **نور نرم و پخش‌شده**: کنار پنجره بزرگ در روز (نور غیرمستقیم)، یا سایهٔ باز. ❌ آفتاب مستقیم ظهر، ❌ فلاش، ❌ نور بالای سر (سایهٔ چشم)، ❌ پشت‌نور شدید. نور اصلی ~۴۵° از جلو-کنار؛ سایهٔ سمت دیگر صورت را با دیوار سفید یا یک بازتابنده (کارتن سفید) کمی روشن کن |
| **پس‌زمینه** | ساده و بدون شلوغی: دیوار یکدست (سفید/کرم/خاکستری روشن) یا پرده؛ **۱–۲ متر فاصله از دیوار** تا سایه نیفتد. رنگ پس‌زمینه با رنگ مو/لباس **کنتراست** داشته باشد (برای کات‌اوت دقیق) |
| **لباس** | **یک‌رنگ و مات**: سرمه‌ای تیره، زغالی، سفید یا بژ؛ با رنگ ایندیگو سایت هماهنگ. یقه‌دار یا کت (حس مدیر محصول). ❌ طرح‌دار/راه‌راه ریز (moiré)، ❌ لوگوی درشت، ❌ رنگ‌های نئونی |
| **صورت** | عینک آفتابی **نه** برای عکس اصلی (چشم‌ها اعتماد می‌سازند). عینک طبی اگر معمولاً می‌زنی بله، بدون بازتاب (کمی زاویه بده). موها مرتب. لبخند ملایم (A) / لبخند باز (B). |
| **دوربین** | دوربین اصلی گوشی (نه دوربین جلو وایدِ سلفی). **لنز ۲× یا حالت Portrait**، فاصله ~۱٫۵–۲ متر (تا اعوجاج کم). یک نفر دیگر یا سه‌پایه با تایمر. فوکوس روی چشم. |
| **وضوح** | **حداقل ۲۴۰۰ پیکسل ضلع بلند** (ترجیحاً اصل فایل ۳۰۰۰–۴۰۳۲). از واتس‌اپ/تلگرام نفرست (فشرده می‌شود)؛ **فایل اصلی** (HEIC/JPG/RAW) را مستقیم کپی کن. |
| **ویرایش** | فقط نور/رنگ ملایم. ❌ فیلتر زیبایی، ❌ HDR تند، ❌ صاف‌کردن پوست، ❌ تغییر فرم صورت. |
| **چند شات** | هر حالت ۱۰+ عکس بگیر؛ حالت چشم باز، دهان بدون حالت عجیب. |

### ۲.۳ آماده‌سازی برای سایت (بعد از انتخاب بهترین A)
1. **حذف پس‌زمینه** (cutout): ابزارهای آنلاین remove.bg / Photoroom / Adobe Express، یا `rembg` (پایتون) → PNG شفاف. مرزهای مو را بررسی کن.
2. **جای‌گذاری روی «قاب برند»:** مستطیل با گوشهٔ بسیار گرد (شعاع ≈ ۴۰px در ۱۰۰۰px) یا **قوس (arch)** رنگ `--primary-soft` (#ECEEFF) و ایندیگو (#3A47D5)؛ سر کمی از قاب بیرون بزند یا داخل بماند (انتخاب سبک خودت). ❌ دقیقاً همان پس‌زمینهٔ آبی تخت سایت مرجع را کپی نکن.
3. خروجی: `hero.webp` ۱۰۰۰×۱۲۵۰ (و نسخهٔ ۲۰۰۰ برای retina اگر خواستی).

### ۲.۴ پرامپت‌های «پرتره استایل‌شده / حرفه‌ای‌تر» (image-to-image)
> ابزار باید **ویرایش با تصویر مرجع** پشتیبانی کند (ChatGPT image edit، Gemini، Midjourney Omni/`--cref`/`--oref`، Flux Kontext و …). **عکس A را ضمیمه کن.** ⚠ حریم خصوصی: عکس را فقط در ابزاری آپلود کن که به آن اعتماد داری.

**P-1: بازسازی نور و پس‌زمینه (واقعی، کم‌تغییر) — توصیه اصلی برای Hero**
```text
Use the attached photo as the identity reference. Keep the person's face, skin tone, beard, hairline, age and proportions
EXACTLY the same. Do not beautify, slim, smooth, or change expression. Only improve it into a professional studio-quality
headshot: soft diffused key light from front-left, gentle fill, natural skin texture preserved, clean neutral cream
background (#F7F4EC) with a very subtle soft gradient, crisp sharp eyes, chest-up framing, 4:5 portrait. Keep the same
clothing but clean up wrinkles. Photorealistic, no text, no logos, no filters, no AI-looking skin.
```

**P-2: پرتره تصویرسازی ادیتوریال (برای About یا تنوع) — همان استایل برند**
```text
Turn the attached photo into a modern editorial flat vector illustration portrait of the same person. Preserve identity:
face shape, hairstyle, beard, glasses (if any), skin tone and a calm confident expression must be clearly recognizable.
Style: flat geometric shapes, subtle paper grain, thin ink outlines, soft shadow. Palette limited to deep ink navy #1E2230,
indigo #3A47D5, lavender #ECEEFF, warm amber #F2A541, cream background #F7F4EC. Chest-up, slight three-quarter turn,
background = a simple indigo arch shape on cream. No text, no logos. 1:1 square.
```

**P-3: پرتره روی قاب برند (اگر خودت cutout داری و فقط پس‌زمینه می‌خواهی)**
```text
Place the attached cut-out portrait on a designed background: a large rounded arch in lavender (#ECEEFF) with a smaller
indigo (#3A47D5) arch offset behind it, tiny amber (#F2A541) spark/lightbulb line icon top-right, cream (#F7F4EC) canvas,
soft ground shadow under the shoulders. Do NOT alter the person's face, hair, skin or clothing at all. 4:5 portrait,
no text, no logo.
```

**P-4: نسخهٔ آواتار/فاویکون (از عکس D)**
```text
Create a square avatar from the attached photo: tight head-and-shoulders crop, face centered, same identity (do not alter
features), soft studio light, solid warm cream background #F7F4EC, 1:1, readable at 48px.
```

**P-5: عکس «در حال تدریس» (اگر عکس C نداری و می‌خواهی صحنه بسازی — ⚠ ریسک تفاوت چهره؛ ترجیحاً عکس واقعی بگیر)**
```text
Using the attached photo as identity reference (keep face exactly), create a photorealistic image of the same man giving
a workshop presentation to a small group in a bright modern training room, standing beside a whiteboard with abstract
sticky-note roadmap (no readable text), warm natural window light, shallow depth of field, documentary style, 3:2.
No logos, no text.
```

---

## ۳) پس‌زمینهٔ Hero (کد، نه AI) — پرامپت برای Cursor

سایت مرجع یک SVG دست‌ساز از آیکون‌های خطی کم‌رنگ دارد (`evidence/E04-hero-pattern.svg`، stroke ۱٫۵۵، opacity ۰٫۲۴–۰٫۳۱). همان **ایده**، با آیکون‌های دنیای تو:

```text
/ponytail full
Create public/images/hero/pattern.svg (1200x620, transparent background, fill none, stroke #3A47D5, stroke-width 1.55,
round caps/joins, each icon 24x24 drawn from simple Lucide-style paths, randomly placed with opacity 0.18-0.30, none
overlapping the left 45% where the headline sits). Icons: graduation cap, light bulb, funnel, kanban columns, roadmap
route with 3 dots, bar chart, magnifier, target, users, check-circle, book, compass, database (SQL), flask/lab (A/B test).
Keep file under 8 KB. Also create a dark-theme variant using stroke #8F9BFF at lower opacity.
```

---

## ۴) کاورهای پروژه (۳:۲ — ۱۲۰۰×۸۰۰)

> هر کاور = *پس‌زمینهٔ مفهومی بدون متن* (AI) + (اختیاری) عنوان در Figma. حاشیهٔ امن ۸٪ از هر لبه. ترکیب‌بندی طوری که ۴۰٪ پایین-چپ آرام باشد (برای برچسب «مشاهدهٔ پروژه»).

### 4.1 Talentaz (شاخص) — **اسکرین‌شات واقعی** + پس‌زمینه
**گام ۱:** از `my.talentaz.app` ۳ اسکرین‌شات تمیز بگیر (لاگین‌شده، بدون اطلاعات شخصی؛ دسکتاپ ۱۶۰۰×۱۰۰۰ و موبایل ۳۹۰×۸۴۴). (توجه: صفحهٔ اصلی بدون لاگین فقط یک SPA خالی با پس‌زمینهٔ کرم `#F7F4EC` بود؛ از داخل اپ بگیر.)
**گام ۲:** پس‌زمینه:
```text
[STYLE BLOCK]
Background scene for a product cover: an abstract learning-path concept — three large soft rounded cards floating at
slight isometric angles on a cream canvas, connected by a thin winding indigo path with small amber nodes, a tiny
checkmark badge and a small light-bulb line icon. Calm area on the lower-left. Leave the center-right empty for a
device mockup. Aspect ratio 3:2, 1200x800. No text.
```
**گام ۳ (Figma/Canva):** قاب ۱۲۰۰×۸۰۰ → پس‌زمینه → اسکرین‌شات دسکتاپ با گوشهٔ گرد ۲۴px و سایه `0 24px 48px rgba(30,34,48,.18)` در مرکز-راست + اسکرین‌شات موبایل کوچک‌تر روی آن. خروجی WebP.

### 4.2 TomanCash — رشد فروش و قیف
```text
[STYLE BLOCK]
Cover illustration for a product-growth case study: a simple sales funnel in indigo with small amber circles flowing
through it, to the left a stylized taxi silhouette made of two rounded shapes (generic, no brand, no logo), to the
right a stylized paper airplane / flight ticket shape (generic), a small rising bar chart in teal at the bottom-right.
Clean, optimistic, calm composition with space bottom-left. 3:2, 1200x800. No text, no numbers, no logos.
```
(بعد از تولید، در Figma نشانگر «+۳۰٪ / +۲۰٪» را اضافه کن، فقط اگر به انتشار اعداد اجازه داری.)

### 4.3 Academy Hamrah Aval — آموزش مبتنی بر شایستگی
```text
[STYLE BLOCK]
Cover illustration for a competency-based training system: a staircase of rounded blocks rising left to right, each
step holding a small line icon (target, person, gear, certificate ribbon), a radar/spider chart (empty, no labels) in
lavender behind, a small amber star on the top step. Educational corporate-academy feeling, no brand logos. 3:2, 1200x800.
No text, no numbers.
```

### 4.4 Product Management Bootcamp
```text
[STYLE BLOCK]
Cover illustration for a product management bootcamp: a kanban board with three columns of rounded sticky cards
(indigo, amber, teal, no text), a roadmap line with milestone flags above it, a small magnifier over a user-persona
card (generic abstract avatar circle, no face), a trophy-like second-place podium in the corner with the "2" shape
omitted. Playful but precise. 3:2, 1200x800. No readable text.
```
> نکتهٔ جایگاه: روی کاور عدد «۲» ننویس؛ در متن کارت/دیالوگ بیاور.

### 4.5 طراحی برنامهٔ جدید — دانشگاه شهید بهشتی
```text
[STYLE BLOCK]
Cover illustration for designing a new university program: an open blueprint/curriculum map made of connected rounded
nodes (courses) grouped in semesters, a classical university building facade with arches simplified to geometric
shapes in lavender, a globe outline with 3 small pins (benchmarking international universities), a pencil and ruler.
Formal and academic yet friendly. 3:2, 1200x800. No text, no logos, no real university emblem.
```

### 4.6 Amirebazar — آژانس دیجیتال مارکتینگ
```text
[STYLE BLOCK]
Cover illustration for a digital marketing agency: a browser window wireframe with header, hero block and cards (no
text), a megaphone shape, a simple grid-layout icon, a generic kanban board fragment, three overlapping speech bubbles (content, design, tech) in indigo/amber/teal.
Energetic but clean. 3:2, 1200x800. No text.
```
> اگر سایت‌های واقعی ساخته‌ای، **اسکرین‌شات آن‌ها بر هر تصویر AI ارجح است.**

---

## ۵) تصویر OG (۱۲۰۰×۶۳۰) — دو نسخه fa/en

**پس‌زمینه (بدون متن):**
```text
[STYLE BLOCK]
Wide social-share background, 1200x630: cream canvas with a large lavender arch on the right third (reserved for the
portrait), faint line-icon pattern (graduation cap, light bulb, funnel, kanban) in indigo at 15% opacity across the
canvas, thin amber underline stroke motif bottom-left. Large calm empty area on the left 55% for headline text.
No text.
```
**ترکیب در Figma:** قاب ۱۲۰۰×۶۳۰ → پس‌زمینه → پرتره cutout (۴:۵) در راست → متن چپ‌چین/راست‌چین:
- fa (راست‌چین، Vazirmatn 800، ~۷۲px): «امیر منصوری» / زیرش «مدیر محصول · هم‌بنیان‌گذار تلنتاز» (۳۲px)
- en (چپ‌چین): "Amir Mansouri" / "Product Manager · Co-founder of Talentaz"
- زیرنویس دامنه کوچک پایین.
حاشیهٔ امن ۶۰px (پلتفرم‌ها کنار را می‌برند). خروجی PNG زیر ۳۰۰KB. بعد از Deploy با Telegram/LinkedIn Post Inspector تست کن (کش پیش‌نمایش).
> 🟡 تولید OG با `ImageResponse` خود Next ممکن است با فارسی (شکل‌دهی حروف/RTL/فونت woff2) مشکل داشته باشد؛ من آزمایش نکرده‌ام؛ تصویر استاتیک ایمن‌تر است.

---

## ۶) فاویکون / آیکون برنامه

**ایده:** مونوگرام «AM» یا «ا» ی فارسی داخل مربع گرد ایندیگو (#3A47D5) با نقطهٔ کوچک کهربایی (#F2A541) به‌عنوان «جرقه/لامپ»؛ باید در ۱۶px خوانا باشد؛ بدون جزئیات ریز.
```text
Design a minimalist app icon / favicon: rounded square (radius 22%) filled indigo #3A47D5, with a bold geometric
monogram "AM" in white built from simple thick strokes (the A's crossbar replaced by a small amber #F2A541 dot),
perfectly centered, flat vector, no gradient, no shadow, must stay legible at 16x16. Output on transparent background,
1:1, 1024x1024.
```
**خروجی‌ها:** `app/icon.svg` (ترجیحاً vector؛ اگر AI نقطه‌ای داد، با Figma/Inkscape بازترسیم یا vectorizer)، `favicon.ico` (16/32/48)، `apple-icon.png` 180×180 (بدون شفافیت، پس‌زمینهٔ ایندیگو)، `icon-192.png`، `icon-512.png`. در Next App Router همین نام‌ها در `app/` شناخته می‌شوند (🟡 با مستندات نسخهٔ نصب‌شده تأیید کن).

---

## ۷) اختیاری

**۴۰۴ (illustration):**
```text
[STYLE BLOCK]
Friendly 404 illustration: a compass lying on an open empty roadmap with a dotted path that ends in a small question-mark
shape (NO letters — use a simple curved line with a dot), a small amber light bulb. 4:3, 800x600, transparent or cream.
```
**نوار تماس (`contact-band.svg`):** الگوی خطی سفید با opacity ۱۰٪ روی `--primary` (مثل Hero، با آیکون‌های ایمیل، پیام، لینک‌دین) — با Cursor بساز.

---

## ۸) چک‌لیست قبل از commit تصاویر
- [ ] هیچ تصویر شامل تلفن/اطلاعات شخصی (حتی در اسکرین‌شات اپ)
- [ ] همهٔ تصاویر WebP بهینه (< ۲۰۰KB کاور، < ۱۵۰KB پرتره)
- [ ] هیچ لوگوی جعلی؛ هیچ متن فارسی داخل تصویر AI
- [ ] کنتراست دکمه/برچسب روی کاورها OK در حالت روشن و تیره
- [ ] `alt` برای همه (دو زبان)
- [ ] OG در Telegram/LinkedIn/WhatsApp تست شد
