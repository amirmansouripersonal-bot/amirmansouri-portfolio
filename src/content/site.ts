export const locales = ["fa", "en"] as const;
export type Locale = (typeof locales)[number];
export type Category = "all" | "product" | "education" | "startup" | "business";

export function isLocale(value: string): value is Locale {
  return value === "fa" || value === "en";
}

type Copy = { fa: string; en: string };

const phone = "09176234839";

function text(locale: Locale, copy: Copy) {
  return copy[locale];
}

function monthLabel(locale: Locale, ym: string) {
  const [year, month] = ym.split("-").map(Number);
  return new Intl.DateTimeFormat(locale === "fa" ? "fa-IR-u-ca-gregory" : "en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, 1)));
}

function periodLabel(locale: Locale, start: string, end: string | null) {
  const startLabel = monthLabel(locale, start);
  const endLabel = end ? monthLabel(locale, end) : text(locale, { fa: "اکنون", en: "Now" });
  return `${startLabel} – ${endLabel}`;
}

const projects = [
  {
    id: "talentaz",
    categories: ["startup", "education", "product"],
    title: { fa: "تلنتاز", en: "Talentaz" },
    role: { fa: "هم‌بنیان‌گذار", en: "Co-founder" },
    period: null as { start: string; end: string | null } | null,
    url: "https://my.talentaz.app" as string | null,
    tags: ["Product Management", "Competency Assessment", "EdTech"],
    summary: {
      fa: "اپلیکیشنی برای یادگیری، آموزش و ارزیابی شایستگی‌ها. به‌عنوان هم‌بنیان‌گذار در تعریف محصول و پیوند آن با نیاز آموزش و ارزیابی نقش دارم.",
      en: "An app for learning, teaching and competency assessment. As co-founder I define the product and tie it to real learning and assessment needs.",
    },
    problem: {
      fa: "یادگیری، آموزش و ارزیابی شایستگی اغلب جدا از هم می‌مانند.",
      en: "Learning, teaching and competency assessment often stay disconnected.",
    },
    action: {
      fa: "محصول را طوری تعریف می‌کنم که به نیاز واقعی آموزش و ارزیابی شایستگی وصل باشد.",
      en: "I define the product so it connects to real learning and competency-assessment needs.",
    },
    results: [] as Copy[],
  },
  {
    id: "pm-bootcamp",
    categories: ["product"],
    title: { fa: "بوت‌کمپ مدیریت محصول همراه اول", en: "Hamrah Aval Product Management Bootcamp" },
    role: { fa: "شرکت‌کننده — رتبهٔ ۲", en: "Participant — 2nd place" },
    period: { start: "2025-05", end: "2025-08" },
    url: null,
    tags: ["Product Vision", "Roadmap", "Jira", "A/B Testing"],
    summary: {
      fa: "پروژه‌های عملی محصول: چشم‌انداز، اولویت‌بندی فیچر، نقشهٔ راه، بک‌لاگ در جیرا، و تحلیل داده و A/B تست.",
      en: "Hands-on product work: vision, feature prioritization, roadmap, Jira backlog, user-data analysis and A/B testing.",
    },
    problem: {
      fa: "تمرین مدیریت محصول باید به خروجی قابل‌پیگیری برسد، نه فقط به سرفصل.",
      en: "The product-management practice had to end in trackable output, not only coursework.",
    },
    action: {
      fa: "چشم‌انداز، اولویت و نقشهٔ راه ساختم، بک‌لاگ را در جیرا پیگیری کردم و با داده و A/B تست تجربه را بهبود دادم.",
      en: "I built vision, priorities and a roadmap, tracked the backlog in Jira, and used data and A/B tests to improve the experience.",
    },
    results: [{ fa: "رتبهٔ ۲ بوت‌کمپ", en: "2nd place in the bootcamp" }],
  },
  {
    id: "sbu-program",
    categories: ["education"],
    title: { fa: "طراحی برنامهٔ جدید — دانشگاه شهید بهشتی", en: "New program design — Shahid Beheshti University" },
    role: { fa: "طراح برنامه", en: "Program designer" },
    period: { start: "2025-01", end: "2025-06" },
    url: null,
    tags: ["Curriculum Design", "Benchmarking", "Stakeholder Management"],
    summary: {
      fa: "بنچمارک دانشگاه‌های بین‌المللی، تحلیل نیاز بازار آموزشی، و طراحی ساختار برنامه و سند الزامات.",
      en: "Benchmarked international universities, analyzed education-market needs, and designed the curriculum structure and requirements.",
    },
    problem: {
      fa: "برنامهٔ تازه باید هم با الگوی دانشگاه‌های بین‌المللی و هم با نیاز بازار آموزشی هم‌خوان باشد.",
      en: "The new program had to match international university patterns and the education market.",
    },
    action: {
      fa: "بنچمارک و تحلیل نیاز را انجام دادم، ساختار و سند الزامات را نوشتم و با اساتید و مقامات ارشد نهایی کردم.",
      en: "I benchmarked and analyzed needs, wrote the structure and requirements, and finalized them with faculty and senior authorities.",
    },
    results: [] as Copy[],
  },
  {
    id: "amirebazar",
    categories: ["business"],
    title: { fa: "امیربازار — آژانس دیجیتال مارکتینگ", en: "amirebazar — digital marketing agency" },
    role: { fa: "بنیان‌گذار و مدیر", en: "Founder and manager" },
    period: { start: "2023-10", end: "2024-10" },
    url: null,
    tags: ["Digital Marketing", "WordPress", "UI/UX", "Team Management"],
    summary: {
      fa: "یک سال مدیریت تیم و پروژه‌ها با ترلو، و طراحی سایت وردپرس با تمرکز بر UI/UX.",
      en: "One year leading the team and projects in Trello, and designing WordPress sites with a UI/UX focus.",
    },
    problem: {
      fa: "پروژه‌های دیجیتال به هماهنگی تیم محتوا، طراحی و فنی و به سایت‌هایی با تمرکز بر رابط نیاز داشت.",
      en: "Digital projects needed coordination across content, design and engineering, and sites with a UI focus.",
    },
    action: {
      fa: "تیم و پروژه‌ها را با ترلو هماهنگ کردم و سایت‌های وردپرس را با تمرکز بر UI/UX طراحی کردم.",
      en: "I coordinated the team and projects in Trello and designed WordPress sites with a UI/UX focus.",
    },
    results: [] as Copy[],
  },
];

const skillGroups: { title: Copy; items: Copy[] }[] = [
  {
    title: { fa: "محصول و استراتژی", en: "Product and strategy" },
    items: [
      { fa: "نقشهٔ راه و PRD", en: "Roadmapping and PRD writing" },
      { fa: "اولویت‌بندی فیچر", en: "Feature prioritization" },
      { fa: "چشم‌انداز محصول", en: "Product vision" },
      { fa: "تحقیق بازار و تحلیل کاربر", en: "Market research and user analysis" },
      { fa: "مدیریت بک‌لاگ", en: "Backlog management" },
    ],
  },
  {
    title: { fa: "داده و آزمایش", en: "Data and experimentation" },
    items: [
      { fa: "SQL و تحلیل داده", en: "SQL and data analysis" },
      { fa: "تحلیل داده‌های کاربر", en: "User data analysis" },
      { fa: "A/B Testing", en: "A/B testing" },
      { fa: "بهبود قیف تبدیل", en: "Funnel optimization" },
    ],
  },
  {
    title: { fa: "آموزش و یادگیری", en: "Education and learning" },
    items: [
      { fa: "طراحی برنامهٔ درسی", en: "Curriculum design" },
      { fa: "ارزیابی نیازهای آموزشی", en: "Training needs assessment" },
      { fa: "آموزش مبتنی بر شایستگی", en: "Competency-based training" },
      { fa: "برگزاری ورکشاپ و رویداد", en: "Workshop and event organization" },
    ],
  },
  {
    title: { fa: "ابزارها", en: "Tools" },
    items: [
      { fa: "Notion", en: "Notion" },
      { fa: "Trello", en: "Trello" },
      { fa: "Jira", en: "Jira" },
      { fa: "SQL", en: "SQL" },
      { fa: "WordPress", en: "WordPress" },
    ],
  },
  {
    title: { fa: "دیجیتال و تیم", en: "Digital and team" },
    items: [
      { fa: "مدیریت تیم و پروژه", en: "Team and project management" },
      { fa: "سایت وردپرس با تمرکز بر UI/UX", en: "WordPress sites with a UI/UX focus" },
      { fa: "مبانی دیجیتال مارکتینگ", en: "Digital marketing fundamentals" },
    ],
  },
];

export function filterProjects<T extends { categories: readonly string[] }>(items: readonly T[], category: Category) {
  if (category === "all") return [...items];
  return items.filter((item) => item.categories.includes(category));
}

export function getContent(locale: Locale) {
  const ui = {
    skip: text(locale, { fa: "پرش به محتوا", en: "Skip to content" }),
    nav: {
      about: text(locale, { fa: "درباره", en: "About" }),
      skills: text(locale, { fa: "مهارت‌ها", en: "Skills" }),
      projects: text(locale, { fa: "پروژه‌ها", en: "Projects" }),
      experience: text(locale, { fa: "تجربه", en: "Experience" }),
      certificates: text(locale, { fa: "گواهی‌ها", en: "Certificates" }),
      education: text(locale, { fa: "تحصیلات", en: "Education" }),
      contact: text(locale, { fa: "تماس", en: "Contact" }),
    },
    resume: text(locale, { fa: "دانلود رزومه", en: "Download résumé" }),
    viewProjects: text(locale, { fa: "مشاهدهٔ پروژه‌ها", en: "View projects" }),
    theme: text(locale, { fa: "تغییر زمینه", en: "Theme" }),
    lang: text(locale, { fa: "English", en: "فارسی" }),
    collapse: text(locale, { fa: "جمع کردن نوار", en: "Collapse sidebar" }),
    expand: text(locale, { fa: "باز کردن نوار", en: "Expand sidebar" }),
    menu: text(locale, { fa: "منو", en: "Menu" }),
    close: text(locale, { fa: "بستن", en: "Close" }),
    filters: {
      all: text(locale, { fa: "همه", en: "All" }),
      product: text(locale, { fa: "محصول", en: "Product" }),
      education: text(locale, { fa: "آموزش", en: "Education" }),
      startup: text(locale, { fa: "استارتاپ", en: "Startup" }),
      business: text(locale, { fa: "کسب‌وکار", en: "Business" }),
    } satisfies Record<Category, string>,
    prev: text(locale, { fa: "قبلی", en: "Previous" }),
    next: text(locale, { fa: "بعدی", en: "Next" }),
    viewProject: text(locale, { fa: "مشاهدهٔ پروژه", en: "View project" }),
    live: text(locale, { fa: "مشاهدهٔ زنده", en: "Live" }),
    problem: text(locale, { fa: "مسئله", en: "Problem" }),
    myRole: text(locale, { fa: "نقش من", en: "My role" }),
    action: text(locale, { fa: "اقدام", en: "Action" }),
    result: text(locale, { fa: "نتیجه", en: "Result" }),
    pause: text(locale, { fa: "توقف حرکت مهارت‌ها", en: "Pause skills" }),
    play: text(locale, { fa: "حرکت مهارت‌ها", en: "Play skills" }),
    copyEmail: text(locale, { fa: "کپی ایمیل", en: "Copy email" }),
    copied: text(locale, { fa: "ایمیل کپی شد", en: "Email copied" }),
    contactTitle: text(locale, { fa: "بیایید دربارهٔ محصول و آموزش حرف بزنیم.", en: "Let's talk product and learning." }),
    contactBody: text(locale, {
      fa: "برای همکاری، فرصت شغلی یا گفت‌وگو دربارهٔ آموزش و محصول پیام بدهید.",
      en: "Reach out for collaboration, a role, or a conversation about product and education.",
    }),
    name: text(locale, { fa: "نام", en: "Name" }),
    email: text(locale, { fa: "ایمیل", en: "Email" }),
    message: text(locale, { fa: "پیام", en: "Message" }),
    send: text(locale, { fa: "ارسال پیام", en: "Send message" }),
    sent: text(locale, { fa: "پیام ذخیره شد.", en: "Message saved." }),
    sendError: text(locale, { fa: "ارسال نشد. دوباره تلاش کنید.", en: "Could not send. Try again." }),
    phone: text(locale, { fa: "تلفن", en: "Phone" }),
  };

  return {
    locale,
    dir: locale === "fa" ? "rtl" : "ltr",
    ui,
    seo: {
      title: text(locale, {
        fa: "امیر منصوری | مدیر محصول و فعال حوزهٔ آموزش",
        en: "Amir Mansouri — Product Manager and Education Builder",
      }),
      description: text(locale, {
        fa: "مدیر محصول در TomanCash، مدیر Business School آکادمی همراه اول و هم‌بنیان‌گذار تلنتاز.",
        en: "Product Manager at TomanCash, Business School Manager at Academy Hamrah Aval, and co-founder of Talentaz.",
      }),
    },
    person: {
      name: text(locale, { fa: "امیر منصوری", en: "Amir Mansouri" }),
      title: text(locale, {
        fa: "مدیر محصول · مدیر مدرسهٔ کسب‌وکار · هم‌بنیان‌گذار تلنتاز",
        en: "Product Manager · Business School Manager · Co-founder of Talentaz",
      }),
      tagline: text(locale, {
        fa: "آموزش را کاربردی‌تر، الهام‌بخش‌تر و در دسترس‌تر می‌سازم.",
        en: "I make learning more practical, inspiring and accessible.",
      }),
      sub: text(locale, {
        fa: "محصول، داده و طراحی آموزش — در یک مسیر.",
        en: "Product, data and learning design, in one path.",
      }),
      email: "amirmansouri.personal@gmail.com",
      phone,
      phoneHref: "tel:+989176234839",
      linkedin: "https://www.linkedin.com/in/amirmansouri80",
      talentaz: "https://my.talentaz.app",
      resume: "/resume/amir-mansouri-resume.pdf",
    },
    about: [
      text(locale, {
        fa: "باور دارم زندگی وقتی واقعاً شروع می‌شود که کاری برای دیگران بکنیم که هرگز نتوانند جبرانش کنند — و برای من آموزش بهترین راه زیستن این باور است. یادگیری و یاددهی بزرگ‌ترین علاقهٔ من است، چون در آن‌ها هم خودم رشد می‌کنم و هم به رشد دیگران کمک می‌کنم.",
        en: "I believe life truly begins when we do something for others that they can never repay, and for me there is no better way to live by this than through education. Learning and teaching are my greatest passions, because through them I grow while helping others grow.",
      }),
      text(locale, {
        fa: "امروز مدیر محصول در TomanCash هستم (از مرداد ۱۴۰۵)، مدیر Business School در آکادمی همراه اول (از نوامبر ۲۰۲۵) و هم‌بنیان‌گذار تلنتاز؛ اپلیکیشنی برای یادگیری، آموزش و ارزیابی شایستگی‌ها.",
        en: "Today I am Product Manager at TomanCash (since August 2026), Business School Manager at Academy Hamrah Aval (since November 2025), and co-founder of Talentaz, an app for learning, teaching and competency assessment.",
      }),
      text(locale, {
        fa: "کارشناسی مدیریت دولتی را در دانشگاه شهید بهشتی خواندم (۲۰۲۱–۲۰۲۵) و اکنون کارشناسی ارشد MBA گرایش سیستم‌های اطلاعاتی مدیریت را در دانشگاه تهران می‌گذرانم (۲۰۲۵–۲۰۲۷). از تدریس VBA و ریاضی به دانشجویان کارشناسی شروع کردم، به طراحی برنامهٔ درسی و آموزش مبتنی بر شایستگی رسیدم، و از آنجا به مدیریت محصول آمدم.",
        en: "I earned a B.A. in Public Administration at Shahid Beheshti University (2021–2025) and I am now an MBA student in Management Information Systems at the University of Tehran (2025–2027). I started by teaching VBA macros and mathematics to undergraduates, moved into curriculum design and competency-based training, and from there into product management.",
      }),
    ],
    skills: skillGroups.map((group) => ({
      title: text(locale, group.title),
      items: group.items.map((item) => text(locale, item)),
    })),
    languages: [
      text(locale, { fa: "انگلیسی", en: "English" }),
      text(locale, { fa: "فارسی", en: "Persian" }),
    ],
    projects: projects.map((project) => ({
      id: project.id,
      categories: project.categories,
      title: text(locale, project.title),
      role: text(locale, project.role),
      period: project.period ? periodLabel(locale, project.period.start, project.period.end) : null,
      url: project.url,
      tags: project.tags,
      summary: text(locale, project.summary),
      problem: text(locale, project.problem),
      action: text(locale, project.action),
      results: project.results.map((item) => text(locale, item)),
    })),
    experience: [
      {
        period: periodLabel(locale, "2023-10", "2024-10"),
        role: text(locale, { fa: "بنیان‌گذار و مدیر", en: "Founder and manager" }),
        org: text(locale, { fa: "امیربازار", en: "amirebazar" }),
        points: [
          text(locale, {
            fa: "هماهنگی تیم با ترلو و طراحی سایت وردپرس با تمرکز بر UI/UX.",
            en: "Coordinated the team in Trello and designed WordPress sites with a UI/UX focus.",
          }),
        ],
      },
      {
        period: periodLabel(locale, "2025-11", null),
        role: text(locale, { fa: "مدیر Business School", en: "Business School Manager" }),
        org: text(locale, { fa: "آکادمی همراه اول", en: "Academy Hamrah Aval" }),
        points: [
          text(locale, {
            fa: "طراحی و پیاده‌سازی سامانهٔ آموزش مبتنی بر شایستگی و بهبود توسعهٔ کارکنان و مدیریت عملکرد.",
            en: "Designed and implemented a competency-based training system, improving employee development and performance management.",
          }),
        ],
      },
      {
        period: periodLabel(locale, "2026-08", null),
        role: text(locale, { fa: "مدیر محصول", en: "Product Manager" }),
        org: "TomanCash",
        points: [],
      },
    ],
    education: [
      {
        period: periodLabel(locale, "2021-09", "2025-09"),
        role: text(locale, { fa: "کارشناسی مدیریت دولتی", en: "B.A. in Public Administration" }),
        org: text(locale, { fa: "دانشگاه شهید بهشتی", en: "Shahid Beheshti University" }),
        points: [
          text(locale, {
            fa: "گزارش ارزیابی و بهبود برای اعضای هیئت علمی.",
            en: "Developed an evaluation and improvement report for the faculty members.",
          }),
          text(locale, {
            fa: "تدریس ماکروهای VBA و ریاضی به دانشجویان کارشناسی.",
            en: "Taught VBA macros and mathematics to undergraduate students.",
          }),
        ],
      },
      {
        period: periodLabel(locale, "2025-10", "2027-10"),
        role: text(locale, { fa: "کارشناسی ارشد MBA، سیستم‌های اطلاعاتی مدیریت", en: "MBA, Management Information Systems" }),
        org: text(locale, { fa: "دانشگاه تهران", en: "University of Tehran" }),
        points: [],
      },
    ],
    certifications: [
      text(locale, { fa: "مسیر یادگیری مدیریت محصول — آکادمی همراه", en: "Product Management Learning Path — Academy Hamrah" }),
      text(locale, { fa: "SQL در ۱۵ روز — Udemy", en: "SQL in 15 Days — Udemy" }),
      text(locale, { fa: "مدرسهٔ چیرگی — بیشتر از یک (QAS)", en: "Mastery School — BishtarAzYek (QAS)" }),
      text(locale, { fa: "مبانی دیجیتال مارکتینگ — Google", en: "Fundamentals of Digital Marketing — Google" }),
    ],
    awards: [
      text(locale, { fa: "رتبهٔ ۲ مسابقهٔ ملی اختراعات — عمق‌سنج حساس به چگالی", en: "2nd place, National Invention Competition — density-sensitive depth gauge" }),
      text(locale, { fa: "رتبهٔ ۲ بوت‌کمپ مدیریت محصول آکادمی همراه", en: "2nd place, Academy Hamrah Product Management Bootcamp" }),
      text(locale, { fa: "داوطلب مددکاری اجتماعی در برنامه‌های بازپروری اعتیاد", en: "Volunteer social worker in addiction rehabilitation programs" }),
    ],
  };
}

export type Content = ReturnType<typeof getContent>;
