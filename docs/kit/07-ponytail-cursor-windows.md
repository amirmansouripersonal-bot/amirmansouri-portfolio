# 07 — ponytail (حالت full) در Cursor روی ویندوز — خلاصه

> منابع: https://github.com/DietrichGebert/ponytail (INSTALL.md، docs/cursor-hooks.md)، https://ponytail.dev/docs. متن‌ها در `evidence/E07`, `E08`. شما نصب را خودت انجام می‌دهی؛ فقط مرور و ریزه‌کاری‌ها.

## نصب (دو راه؛ **با هم نه — یا یکی یا دیگری**)
**الف) Hooks (توصیه‌شده؛ تنها راهی که `/ponytail full` را معنادار می‌کند)**
```powershell
git clone https://github.com/DietrichGebert/ponytail C:\tools\ponytail
node C:\tools\ponytail\scripts\cursor-hooks.js install            # همهٔ پروژه‌ها: ~/.cursor/hooks.json
node C:\tools\ponytail\scripts\cursor-hooks.js install --project  # فقط این پروژه (از داخل پوشهٔ پروژه اجرا کن)
```
- پوشهٔ clone را **جابه‌جا نکن** (hooks مسیرش را صدا می‌زنند؛ اگر جابه‌جا شد install را دوباره بزن). `node` باید در PATH باشد. Cursor فایل را reload می‌کند؛ **چت جدید** باز کن.
- حذف: `node C:\tools\ponytail\scripts\cursor-hooks.js uninstall` (با `--project` اگر پروژه‌ای نصب کردی).

**ب) قاعدهٔ همیشه‌روشن (rule) — جایگزین، نه مکمل**
کپی `.cursor/rules/ponytail.mdc` از مخزن به `<پروژه>\.cursor\rules\ponytail.mdc`. سطح **ثابت** است؛ `/ponytail …` کار نمی‌کند.

**تنافی:** تا وقتی `.cursor/rules/ponytail.mdc` در workspace هست، hooks **چیزی تزریق نمی‌کنند** و دستورهای `/ponytail …` فقط یک اطلاعیه می‌دهند و سطح را تغییر نمی‌دهند (docs/cursor-hooks.md، «Coexistence»). برای مدیریت سطح با hooks، فایل rule را **پاک کن**.

## سوییچ سطح
- `/ponytail full` — حالت full (پیش‌فرض خود ponytail؛ ponytail.dev: «full is the default»). `lite` · `ultra` · `off` هم هست؛ `/ponytail` فقط سطح فعلی را گزارش می‌دهد؛ `/ponytail default full` پیش‌فرض را در config ذخیره می‌کند (`%APPDATA%\ponytail\config.json`).
- **فقط اگر پیام با `/ponytail` شروع شود شناسایی می‌شود:** کد hook (`ponytail-mode-tracker.js`) پیام را trim می‌کند و با `^[/@$]ponytail` می‌خواند. پس در پرامپت‌ها `/ponytail full` **خط اول** است (چیزی قبلش نباشد). این سوییچ تا پایان همان گفتگو می‌ماند.
- سایر دستورها: `/ponytail-review` · `/ponytail-audit` · `/ponytail-debt` · `/ponytail-gain` · `/ponytail-help`.

## محدودیت‌های مستند (مهم)
- **ویندوز: هر prompt حدود ۱ ثانیه** تأخیر (راه‌اندازی PowerShell برای hook؛ اندازه‌گیری ۱٫۰۵–۱٫۳ ثانیه).
- **Subagent ها ruleset را نمی‌گیرند** و **cloud agent ها `sessionStart` ندارند.** → `/implement-spec` (AI Hero) را استفاده نکن؛ `/implement` + `/code-review` (که خودش sub‌agent دارد؛ بازبینی است و عیبی ندارد).
- من صحت نصب را روی ویندوز تو آزمایش نکردم؛ نتایج ثبت‌شدهٔ مؤلف با Cursor 3.20.17/Windows 11 در docs است.

## ترکیب با AI Hero
| مرحله | ابزار |
|---|---|
| برنامه‌ریزی، هم‌راستایی، PRD، تیکت | **AI Hero**: `grill-with-docs` → `to-spec` → `to-tickets` (ponytail لازم نیست) |
| نوشتن کد هر تیکت | **`/ponytail full`** + `/implement Tn` (کمترین کد ممکن، آخر هر پاسخ: «چه چیزی را نادیده گرفتم/ریسک») |
| بازبینی | `/code-review` (AI Hero) و/یا `/ponytail-review` |
| باگ سخت | `diagnosing-bugs` با `/ponytail full` |

**تضادهای احتمالی و راه‌حل:** ponytail می‌گوید برای منطق پرریسک «یک تست کوچک»، اما `tdd` (AI Hero) حلقهٔ کامل red-green است → برای این پروژه `tdd` را فقط برای ماژول‌های خالص (content/locale/filter) بخواه. ponytail تمایل دارد از قابلیت پلتفرم استفاده کند (مثلاً `<dialog>` بومی) → با PRD هم‌خوان است.
