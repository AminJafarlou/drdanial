/** Set SITE_URL at build time for a custom domain or change the default here. */
export const siteUrl = (
  process.env.SITE_URL || "https://drdanialjafarlou.ir"
).replace(/\/+$/, "");
export const basePath =
  process.env.NODE_ENV === "production"
    ? new URL(siteUrl).pathname.replace(/\/$/, "")
    : "";
export type Locale = "en" | "fa";

export const profilePaths = { fa: "/", en: "/en/" } as const;
export const sectionPages = ["services", "about", "appointments"] as const;
export type Section = (typeof sectionPages)[number];
export type Page = "home" | Section;
export function pagePath(locale: Locale, page: Page) {
  return page === "home" ? profilePaths[locale] : `/${locale}/${page}/`;
}
export function languageUrls(page: Page) {
  const fa = siteUrl + pagePath("fa", page);
  return { fa, en: siteUrl + pagePath("en", page), "x-default": fa };
}

export const doctor = {
  instagram: "https://www.instagram.com/drjafarlou/",
  appointments: [
    {
      en: "DoctorTo",
      fa: "دکترتو",
      url: "https://doctoreto.com/doctor/dr-daniyal-jafarlou/qODQwG",
    },
    {
      en: "Nobat.ir",
      fa: "نوبت دات آی‌آر",
      url: "https://nobat.ir/drdanialjafarlou",
    },
    {
      en: "Paziresh24",
      fa: "پذیرش۲۴",
      url: "https://www.paziresh24.com/dr/دکتر-دانیال-جعفرلو/",
    },
  ],
  phone: "", // International dialing format, e.g. +98 followed by the number.
  address: { en: "", fa: "" },
  hours: { en: "", fa: "" },
  logo: "", // Optional local image path, e.g. /images/logo.webp
  portrait: "/images/danial-jafarlou.webp",
  headshot: "/images/profile-headshot.webp",
  socialImage: "/images/profile-share.jpg",
  en: {
    first: "Dr. Danial",
    last: "Jafarlou",
    specialty: "Urologist",
    fellowship: "Fellowship in Urologic Oncology",
    city: "Tabriz, Iran",
  },
  fa: {
    first: "دکتر دانیال",
    last: "جعفرلو",
    specialty: "متخصص اورولوژی",
    fellowship: "فلوشیپ اوروانکولوژی",
    city: "تبریز، ایران",
  },
};

export const copy = {
  en: {
    menu: {
      home: "Home",
      services: "Services",
      about: "About",
      appointments: "Appointments",
    },
    oncology: "Urologic oncology",
    oncologyIntro:
      "Consultations for people with kidney, bladder or prostate cancer, including a review of imaging, pathology reports and questions about care.",
    profile: "Physician profile",
    topics: "Areas of care",
    visit: "Patient guide",
    about: "About the doctor",
    intro:
      "Consultations for cancers of the kidney, bladder and prostate, as well as urinary symptoms and men’s health.",
    explore: "Explore areas of care",
    guide: "Prepare for a visit",
    specialty: "Medical specialty",
    topicTitle: "Areas of urological care",
    topicIntro:
      "Common concerns you can discuss during a urology consultation.",
    cards: [
      [
        "Kidney & urinary tract",
        "Kidney stones, flank pain and blood in the urine.",
      ],
      [
        "Bladder health",
        "Urinary frequency, leakage and recurring urinary infections.",
      ],
      [
        "Prostate health",
        "Prostate enlargement, changes in urine flow and screening questions.",
      ],
      [
        "Men’s health",
        "Sexual health, male fertility and testicular concerns.",
      ],
    ],
    bio: "About",
    bioText: "is a urologist in",
    bioEnd:
      "Consultations offer a chance to describe symptoms, review earlier test results and discuss next steps.",
    faq: "Before your visit",
    questions: [
      [
        "What should I bring?",
        "Bring a list of medicines you take and any relevant lab results, imaging reports or records from earlier visits.",
      ],
      [
        "How can I prepare my questions?",
        "Write down when your symptoms started, how often they occur and what you would most like to discuss.",
      ],
      [
        "Can I discuss a sensitive concern?",
        "Yes. Sexual health, fertility and bladder control are common topics in a urology consultation.",
      ],
    ],
    office: "Practice information",
    credential: "Fellowship",
    booking: "Appointment information",
    bookingIntro:
      "Choose a directory to see Dr. Jafarlou’s profile and check appointment availability.",
    phone: "Telephone",
    address: "Address",
    hours: "Office hours",
    location: "Location",
    skip: "Skip to content",
    navigation: "Main navigation",
    footerPages: "Explore the site",
  },
  fa: {
    menu: {
      home: "خانه",
      services: "خدمات",
      about: "درباره پزشک",
      appointments: "نوبت‌دهی",
    },
    oncology: "سرطان‌های دستگاه ادراری و تناسلی",
    oncologyIntro:
      "مشاوره برای مبتلایان به سرطان کلیه، مثانه یا پروستات، بررسی تصاویر پزشکی و گزارش آسیب‌شناسی و گفت‌وگو درباره روند درمان.",
    profile: "معرفی پزشک",
    topics: "حوزه‌های تخصصی",
    visit: "راهنمای مراجعان",
    about: "درباره پزشک",
    intro:
      "مشاوره درباره سرطان‌های کلیه، مثانه و پروستات، مشکلات ادراری و سلامت مردان.",
    explore: "حوزه‌های تخصصی",
    guide: "آمادگی برای ویزیت",
    specialty: "تخصص پزشکی",
    topicTitle: "حوزه‌های تخصصی اورولوژی",
    topicIntro:
      "در جلسه مشاوره می‌توانید درباره این موضوعات با پزشک گفت‌وگو کنید.",
    cards: [
      ["کلیه و مجاری ادراری", "سنگ کلیه، درد پهلو و وجود خون در ادرار."],
      ["سلامت مثانه", "تکرر ادرار، بی‌اختیاری و عفونت‌های مکرر ادراری."],
      [
        "سلامت پروستات",
        "بزرگی پروستات، تغییر جریان ادرار و پرسش‌های مربوط به غربالگری.",
      ],
      ["سلامت مردان", "سلامت جنسی، باروری مردان و مشکلات بیضه."],
    ],
    bio: "درباره",
    bioText: "متخصص اورولوژی در",
    bioEnd:
      "در جلسه ویزیت می‌توانید درباره علائم خود صحبت کنید، نتایج آزمایش‌های قبلی را با پزشک مرور کنید و درباره قدم بعدی تصمیم بگیرید.",
    faq: "پیش از مراجعه",
    questions: [
      [
        "برای ویزیت چه مدارکی همراه داشته باشم؟",
        "فهرست داروهای مصرفی، نتیجه آزمایش‌ها، گزارش‌های تصویربرداری و مدارک مرتبط با ویزیت‌های قبلی را همراه بیاورید.",
      ],
      [
        "چطور پرسش‌هایم را برای ویزیت آماده کنم؟",
        "زمان شروع علائم، دفعات بروز آن‌ها و موضوعاتی را که می‌خواهید با پزشک در میان بگذارید یادداشت کنید.",
      ],
      [
        "آیا می‌توانم درباره مسائل خصوصی صحبت کنم؟",
        "بله. سلامت جنسی، باروری و کنترل ادرار از موضوعات رایج در مشاوره اورولوژی هستند.",
      ],
    ],
    office: "اطلاعات مطب",
    credential: "دوره تکمیلی",
    booking: "اطلاعات نوبت‌دهی",
    bookingIntro:
      "برای دیدن صفحه دکتر جعفرلو و بررسی نوبت‌های موجود، یکی از سامانه‌ها را انتخاب کنید.",
    phone: "تلفن",
    address: "نشانی",
    hours: "ساعات کاری",
    location: "محل فعالیت",
    skip: "رفتن به محتوای اصلی",
    navigation: "منوی اصلی",
    footerPages: "دسترسی سریع",
  },
};
