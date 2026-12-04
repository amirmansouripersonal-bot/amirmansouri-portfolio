# پورتفولیوی امیر منصوری

سایت دوزبانه. فارسی در `/fa` و انگلیسی در `/en`. `/` به زبان ذخیره‌شده یا فارسی می‌رود.

```bash
npm run dev
npm test
npm run build
```

رمز صفحهٔ پیام‌ها (`/admin`) در `.env.local` با نام `INBOX_PASSWORD` است. اگر نباشد، مقدار پیش‌فرض `changeme` است. پیام‌ها در `data/messages.json` می‌مانند. این فایل روی دیسک Vercel نمی‌ماند.

عکس‌ها را با همین اسم جایگزین کن تا جای‌نگهدار برداشته شود:

- `public/images/portrait/hero.webp`
- `public/images/portrait/about.webp`
- `public/images/projects/<id>.webp`
- `public/resume/amir-mansouri-resume.pdf` همین حالا رزومهٔ یک نوامبر است.

بعد از گذاشتن عکس، یک بار دیگر `npm run dev` یا build لازم است.
