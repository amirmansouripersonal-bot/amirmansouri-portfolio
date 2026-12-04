# 02 — Design System پورتفولیوی امیر منصوری

> مبنا: ساختار و کیفیت جزئیات سایت مرجع (`01-reverse-engineering-spec.md`) + شخصیت امیر: **آموزش‌محور، مدیر محصول، بنیان‌گذار تلنتاز، «کاری برای دیگران بکن که نتوانند جبران کنند»**.
> حس بصری: **گرم، آموزشی، دقیق و کم‌ادعا** (مثل یک دفترچهٔ یادداشت طراحی‌شده + داشبورد محصول)، نه کپی آبی-سفید سایت مرجع.
> ✅ = اعداد تأییدشده (کنتراست WCAG محاسبه شد) · 🟡 = پیشنهاد من، قابل تغییر.

---

## ۱) اصول (۵ قانون)

1. **فارسی‌اول و RTL واقعی** (نه فقط `dir=rtl`): از *logical properties* (`margin-inline`, `padding-inline`, `inset-inline`, `text-align:start`) استفاده کن؛ فقط آیکون‌های جهت‌دار (فلش/شورون) آینه شوند.
2. **یک جمله، یک ادعا:** هر بخش با یک تیتر بزرگ و یک جملهٔ توضیح؛ اعداد (٪۳۰ و …) قهرمان صفحه‌اند.
3. **گرم + دقیق:** پس‌زمینهٔ کرم گرم (هم‌خانوادهٔ تلنتاز) + جوهری تیره + یک رنگ برند + یک اکسنت.
4. **حرکت کم، با معنا و قابل خاموش شدن** (`prefers-reduced-motion`).
5. **مدیر محصول‌بودن را نشان بده:** هر پروژه = *مسئله ← نقش من ← اقدام ← نتیجه* (case study مختصر)، نه فقط تصویر.

---

## ۲) رنگ (Tokens) 🟡 + کنتراست ✅

### روشن (پیش‌فرض)
| توکن | مقدار | کاربرد | کنتراست روی canvas ✅ |
|---|---|---|---|
| `--canvas` | `#F7F4EC` | پس‌زمینهٔ صفحه (هم‌خانوادهٔ پس‌زمینهٔ تلنتاز که `#F7F4EC` است [مشاهده‌شده در HTML تلنتاز]) | – |
| `--paper` | `#FFFFFF` | کارت‌ها | – |
| `--ink` | `#1E2230` | متن اصلی | **14.4:1** |
| `--secondary` | `#444A5A` | متن ثانویه | **8.05:1** |
| `--muted` | `#5F6677` | متن کم‌اهمیت | **5.23:1** (AA) |
| `--line` | `#E3DFD2` | خطوط/حاشیه | – |
| `--primary` | `#3A47D5` | دکمه، لینک، نقطهٔ تایم‌لاین | **6.28:1** روی canvas؛ سفید روی آن **6.9:1** |
| `--primary-dark` | `#2B35B0` | hover/active | سفید روی آن **9.38:1** |
| `--primary-soft` | `#ECEEFF` | پس‌زمینهٔ آیتم فعال | `primary-dark` روی آن **8.15:1** |
| `--accent` | `#F2A541` | هایلایت (لامپ، عدد کلیدی، underline) | `ink` روی آن **7.71:1** (متن سفید روی accent ❌ نکن) |
| `--success` | `#0F7A6B` | «Live»، وضعیت موفق | **4.76:1** |
| `--shadow-rgb` | `30 34 48` | پایهٔ سایه‌ها | – |

### تیره (اختیاری ولی توصیه می‌شود)
| توکن | مقدار | کنتراست ✅ |
|---|---|---|
| `--canvas` | `#12141C` | – |
| `--paper` | `#1B1E29` | – |
| `--ink` | `#ECEAF5` | **15.45:1** |
| `--secondary` | `#A7ADBF` | **8.2:1** |
| `--primary` | `#8F9BFF` | **7.26:1** |
| `--line` | `#2A2E3D` | – |

```css
:root{
  --canvas:#F7F4EC; --paper:#FFFFFF;
  --ink:#1E2230; --secondary:#444A5A; --muted:#5F6677; --line:#E3DFD2;
  --primary:#3A47D5; --primary-dark:#2B35B0; --primary-soft:#ECEEFF;
  --accent:#F2A541; --success:#0F7A6B;
}
[data-theme="dark"]{
  --canvas:#12141C; --paper:#1B1E29;
  --ink:#ECEAF5; --secondary:#A7ADBF; --muted:#8890A5; --line:#2A2E3D;
  --primary:#8F9BFF; --primary-dark:#B4BDFF; --primary-soft:#232845;
}
```
> `--muted` در حالت تیره را خودت با ابزار کنتراست چک کن (من فقط جفت‌های جدول را اندازه گرفتم).

**قانون استفاده (۶۰/۳۰/۱۰):** ۶۰٪ canvas/paper، ۳۰٪ ink/خطوط، ۱۰٪ primary + accent. نوار تماس انتهای صفحه = تنها بلوک تمام‌رنگ (`--primary` با متن سفید)، مثل ایدهٔ مرجع.

---

## ۳) تایپوگرافی

| نقش | فونت | منبع |
|---|---|---|
| فارسی (و عنوان‌ها) | **Vazirmatn** (فونت متغیر، لایسنس OFL، آزاد) | github.com/rastikerdar/vazirmatn یا بستهٔ npm `vazirmatn` |
| لاتین | **Inter** (متغیر) یا خود Vazirmatn (که شامل لاتین هم هست؛ ساده‌تر و هماهنگ‌تر) | `@fontsource-variable/inter` |
| کد/عدد (اختیاری) | `ui-monospace` | سیستمی |

**⚠ برای ایران:** `next/font/google` هنگام build فونت را از Google دانلود می‌کند و بدون VPN ممکن است خطا بدهد. **توصیه:** فایل `woff2` را در `public/fonts/` یا `src/app/fonts/` بگذار و از `next/font/local` استفاده کن (کاملاً آفلاین، سریع‌تر، بدون درخواست خارجی).

```ts
// src/app/fonts.ts
import localFont from "next/font/local";
export const vazirmatn = localFont({
  src: "./fonts/Vazirmatn[wght].woff2",   // نام فایل را مطابق بستهٔ دانلودی بگذار
  variable: "--font-sans",
  display: "swap",
  weight: "100 900",
});
```

### قوانین حیاتی فارسی (از سایت مرجع **نباید** کپی شوند)
- **`letter-spacing` در فارسی همیشه `0`** (سایت مرجع روی عنوان‌ها `-0.078em` دارد که برای لاتین خوب است ولی حروف چسبیدهٔ فارسی را می‌شکند). برای `[lang="en"]` می‌توانی منفی ملایم (`-0.03em` تا `-0.05em`) بدهی.
- `line-height` فارسی بلندتر: بدنه **1.9**، عنوان‌ها **1.35**–1.45 (سایت مرجع .98 دارد → در فارسی نقطه‌ها و اعراب می‌پرند).
- **ارقام فارسی** در نسخهٔ `fa`: در کد با `new Intl.NumberFormat("fa-IR")` تبدیل کن (نه در محتوای ثابت)، نسخهٔ `en` ارقام لاتین.
- **نیم‌فاصله** (ZWNJ `‌`) را در متن‌ها رعایت کن («می‌خواهم»، «پروژه‌ها»).
- `text-wrap: balance` برای تیترها (در فارسی هم کار می‌کند).

### مقیاس (Fluid) 🟡 — الهام از سایت مرجع
| توکن | مقدار | وزن |
|---|---|---|
| `--fs-display` (نام در Hero) | `clamp(2.6rem, 5.2vw, 5.5rem)` | 800 |
| `--fs-tagline` | `clamp(1.4rem, 2.6vw, 2.6rem)` | 600 |
| `--fs-h2` | `clamp(1.9rem, 3.6vw, 3.6rem)` | 780 |
| `--fs-h3` | `clamp(1.1rem, 1.5vw, 1.35rem)` | 700 |
| `--fs-body` | `1rem`–`1.0625rem` | 400–450 |
| `--fs-small` | `.9rem` | 500 |

---

## ۴) فاصله، چیدمان، شعاع

| توکن | مقدار | مرجع |
|---|---|---|
| `--gutter` | `clamp(16px, 5vw, 32px)` موبایل؛ `clamp(24px, 3.2vw, 56px)` دسکتاپ | مرجع (مشاهده‌شده) |
| `--content-width` | `1200px` 🟡 (مرجع ۱۳۶۰) | – |
| `--section-gap` | `clamp(64px, 8vw, 120px)` | مرجع: `clamp(69px,8.2vw,126px)` |
| مقیاس فاصله | 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 (مضرب ۴) 🟡 | – |
| حداقل هدف لمس | **44×44px** | مرجع |
| `--r-sm` | 8px (دکمه، چیپ) | مرجع ۷–۹px |
| `--r-md` | 16px (کارت گواهی/About) | مرجع ۱۶–۱۹ |
| `--r-lg` | 24px (کارت پروژه) | مرجع ۲۳ |
| `--r-xl` | `clamp(24px, 4.2vw, 56px)` (پرتره) | مرجع ۶۳ |
| `--r-full` | 999px | – |

### شبکه و بریک‌پوینت‌ها (برگرفته از مرجع، ساده‌شده) 🟡
| نام | شرط | چیدمان |
|---|---|---|
| mobile | `< 760px` | هدر ثابت + منوی کشویی + **تب‌بار پایین**؛ تک‌ستونه؛ کارت پروژه ~۸۶٪ عرض (scroll-snap) |
| tablet | `760–1120px` | سایدبار باریک؛ Hero دو ستونه با پرتره کوچک؛ پروژه ~۵۳٪ |
| desktop | `≥ 1121px` | سایدبار ۲۲۴px (قابل جمع‌شدن)، Hero با پرتره هم‌قد ستون، ریل پروژه ~۴۲٪ |

> در RTL سایدبار **سمت راست** است (`inset-inline-start`).

---

## ۵) سایه و عمق
```css
--shadow-1: 0 6px 14px rgb(30 34 48 / .06);   /* کارت */
--shadow-2: 0 10px 24px rgb(30 34 48 / .10);  /* hover */
--shadow-portrait: 0 12px 36px rgb(30 34 48 / .14);
--shadow-primary: 0 6px 18px rgb(58 71 213 / .24); /* hover دکمهٔ اصلی */
```
(الگو از مرجع: سایه‌های خیلی ملایم، سرد، آلفای ۳–۱۰٪.)

---

## ۶) حرکت (Motion)

```css
--ease: cubic-bezier(.16, 1, .3, 1);   /* همان منحنی مرجع (مشاهده‌شده) */
--t-fast: .2s; --t-base: .26s; --t-slow: .55s;
```
| الگو | مشخصات |
|---|---|
| Hero ورود | opacity 0→1 + `translateY(14px)→0`، ۰٫۶۸s، تأخیر پلکانی ۶۰ms |
| Reveal اسکرول | `IntersectionObserver`، opacity + translate ۱۴–۲۰px (در RTL محور X را معکوس کن) |
| کارت پروژه hover | `translateY(-3px)`، تصویر `scale(1.04)`، سایه ۱→۲ |
| دکمه active | `scale(.97)` |
| Marquee مهارت‌ها (اختیاری) | `translateX` خطی ۵۰s؛ **با hover مکث**، **دکمهٔ خاموش/روشن**، ماسک محو دو لبه |
| Dialog | `translateY(9px) scale(.986)` → ۰٫۲۵s |
| `prefers-reduced-motion: reduce` | همه ۰٫۰۱ms، بدون marquee، بدون parallax |

**ایدهٔ اختصاصی امیر 🟡 (برای متفاوت بودن):** یک «لامپ/خط آموزشی» اکسنت (`--accent`) که زیر کلمهٔ کلیدی تیتر Hero با انیمیشن خطِ‌کشیدن (stroke-dashoffset) ظاهر می‌شود؛ و **عدد‌های دستاورد (۳۰٪، ۲۰٪، ۶۰٪)** با count-up یک‌بار.

---

## ۷) کامپوننت‌ها (فهرست برای Cursor)

`SiteShell` (سایدبار/تب‌بار) · `LangSwitch` · `ThemeToggle` · `Hero` · `Stat` · `Button` (primary/secondary/ghost) · `Chip` · `SectionHeading` · `ProjectCard` · `ProjectRail` (scroll-snap + فیلتر + کنترل‌ها) · `ProjectDialog` (از `<dialog>` بومی) · `SkillLane` (+ marquee اختیاری) · `Timeline`/`TimelineItem` · `AboutCard` · `CertificateCard` · `ContactBand` (+ CopyEmail) · `Footer`.

حالت‌های هر کامپوننت تعاملی: default / hover / focus-visible / active / disabled. focus: `outline: 2px solid var(--primary); outline-offset: 3px`.

---

## ۸) دسترس‌پذیری و کیفیت (چک‌لیست)
- [ ] کنتراست متن ≥ 4.5:1 (جدول بالا)
- [ ] `lang` و `dir` درست روی `<html>` بر اساس locale
- [ ] لینک «پرش به محتوا»، `aria-current` برای ناوبری، `focus-visible`
- [ ] همهٔ تصاویر `alt` معنی‌دار (فارسی در fa)
- [ ] همه‌چیز با کیبورد قابل استفاده؛ `Esc` برای dialog
- [ ] Lighthouse موبایل: Performance ≥ 90، Accessibility ≥ 95، SEO ≥ 95
- [ ] CLS ≈ 0 (تصاویر با `width/height` یا `fill` + `sizes`)
