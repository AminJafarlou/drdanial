import Image from "next/image";
import type { Metadata } from "next";
import {
  Activity,
  BookOpen,
  ClipboardList,
  Droplets,
  Globe2,
  Instagram,
  CalendarDays,
  Plus,
  ScanHeart,
  Stethoscope,
  Waves,
} from "lucide-react";
import {
  basePath,
  copy,
  doctor,
  languageUrls,
  pagePath,
  type Page,
  siteUrl,
  type Locale,
} from "@/config/doctor";

const icons = [Droplets, Waves, Activity, ScanHeart];
const name = (locale: Locale) =>
  doctor[locale].first + " " + doctor[locale].last;

export function profileMetadata(locale: Locale, page: Page = "home"): Metadata {
  const d = doctor[locale];
  const c = copy[locale];
  const title = [
    page === "home" ? "" : c.menu[page],
    name(locale),
    d.fellowship,
    d.city,
  ]
    .filter(Boolean)
    .join(" | ");
  const description = {
    home: c.intro,
    about: [name(locale), d.specialty, d.fellowship, d.city].join(" · "),
    services: c.oncologyIntro,
    appointments: c.bookingIntro,
  }[page];
  return {
    title,
    description,
    alternates: {
      canonical: siteUrl + pagePath(locale, page),
      languages: languageUrls(page),
    },
    openGraph: {
      title,
      description,
      url: siteUrl + pagePath(locale, page),
      locale: locale === "fa" ? "fa_IR" : "en_US",
      type: "website",
      images: [
        {
          url: siteUrl + doctor.socialImage,
          width: 1200,
          height: 630,
          alt: name(locale),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [siteUrl + doctor.socialImage],
    },
    icons: { icon: basePath + "/mark.svg" },
  };
}

function Brand({ locale }: { locale: Locale }) {
  return (
    <a
      className="brand inline-flex items-center gap-3"
      href={basePath + pagePath(locale, "home")}
    >
      {doctor.logo ? (
        <Image src={basePath + doctor.logo} alt="" width={44} height={44} />
      ) : (
        <span className="mark" aria-hidden="true">
          <Stethoscope size={25} strokeWidth={1.7} />
        </span>
      )}
      <span>
        <strong>{name(locale)}</strong>
        <small>{doctor[locale].specialty}</small>
      </span>
    </a>
  );
}

export function Profile({
  locale,
  page = "home",
}: {
  locale: Locale;
  page?: Page;
}) {
  const d = doctor[locale],
    c = copy[locale],
    fa = locale === "fa";
  const other = fa ? "en" : "fa";
  const fullName = name(locale);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type":
          page === "home" || page === "about" ? "ProfilePage" : "WebPage",
        url: siteUrl + pagePath(locale, page),
        inLanguage: locale,
        mainEntity: { "@id": siteUrl + "/#doctor" },
      },
      {
        "@type": "Person",
        "@id": siteUrl + "/#doctor",
        name: fullName,
        alternateName: name(other),
        jobTitle: d.specialty,
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          name: d.fellowship,
        },
        workLocation: { "@type": "Place", name: d.city },
        sameAs: [
          doctor.instagram,
          ...doctor.appointments.map(({ url }) => url),
        ],
        image: siteUrl + doctor.portrait,
        ...(doctor.phone && { telephone: doctor.phone }),
        ...(doctor.address[locale] && { address: doctor.address[locale] }),
      },
      ...(page === "appointments"
        ? [
            {
              "@type": "FAQPage",
              inLanguage: locale,
              mainEntity: c.questions.map(([q, a]) => ({
                "@type": "Question",
                name: q,
                acceptedAnswer: { "@type": "Answer", text: a },
              })),
            },
          ]
        : []),
    ],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <a className="skip" href="#main">
        {c.skip}
      </a>
      <div className="min-h-screen supports-[height:100dvh]:min-h-dvh">
        <header>
          <div className="wrap header-row flex flex-wrap items-center justify-between gap-4">
            <Brand locale={locale} />
            <nav className="flex items-center gap-7" aria-label={c.navigation}>
              {(["home", "services", "about", "appointments"] as const).map(
                (key) => (
                  <a
                    key={key}
                    aria-current={page === key ? "page" : undefined}
                    href={basePath + pagePath(locale, key)}
                  >
                    {c.menu[key]}
                  </a>
                ),
              )}
            </nav>
            <a
              className="lang inline-flex items-center gap-2"
              href={basePath + pagePath(other, page)}
              hrefLang={other}
              lang={other}
            >
              <Globe2 size={16} />
              {fa ? "English" : "فارسی"}
            </a>
          </div>
        </header>
        <main id="main">
          {page === "home" && (
            <>
              <section className="hero">
                <div className="wrap hero-grid grid items-center">
                  <div className="hero-copy">
                    <div className="eyebrow flex items-center gap-3">
                      <i />
                      {d.city}
                    </div>
                    <h1>
                      {d.first} <span>{d.last}</span>
                    </h1>
                    <div className="specialty">
                      {d.specialty} · {d.fellowship}
                    </div>
                    <p className="intro">{c.intro}</p>
                    <div className="actions flex flex-wrap gap-3">
                      <a
                        className="button primary"
                        href={basePath + pagePath(locale, "appointments")}
                      >
                        <CalendarDays size={18} />
                        {c.booking}
                      </a>
                      <a
                        className="button secondary"
                        href={basePath + pagePath(locale, "services")}
                      >
                        <BookOpen size={18} />
                        {c.explore}
                      </a>
                    </div>
                  </div>
                  <figure className="portrait">
                    <Image
                      src={basePath + doctor.portrait}
                      width={1200}
                      height={900}
                      priority
                      sizes="(max-width: 760px) 94vw, 48vw"
                      alt={fullName}
                    />
                  </figure>
                </div>
              </section>
              <div className="wrap home-links grid md:grid-cols-3">
                {(
                  [
                    ["appointments", CalendarDays, c.bookingIntro],
                    ["services", Stethoscope, c.topicIntro],
                    ["about", BookOpen, d.fellowship],
                  ] as const
                ).map(([key, Icon, summary]) => (
                  <a href={basePath + pagePath(locale, key)} key={key}>
                    <span className="tile-icon">
                      <Icon size={24} />
                    </span>
                    <h2>{c.menu[key]}</h2>
                    <p>{summary}</p>
                  </a>
                ))}
              </div>
            </>
          )}
          {page !== "home" && (
            <section className="page-banner">
              <div className="wrap">
                <a href={basePath + pagePath(locale, "home")}>{c.menu.home}</a>
                <span aria-hidden="true"> / </span>
                {c.menu[page]}
                <h1>{c.menu[page]}</h1>
              </div>
            </section>
          )}
          {page === "services" && (
            <section className="wrap section" id="care">
              <div className="oncology">
                <div className="eyebrow">{d.fellowship}</div>
                <h2>{c.oncology}</h2>
                <p>{c.oncologyIntro}</p>
              </div>
              <h2>{c.topicTitle}</h2>
              <p className="section-lead">{c.topicIntro}</p>
              <div className="cards grid sm:grid-cols-2 lg:grid-cols-4">
                {c.cards.map(([title, desc], i) => {
                  const Icon = icons[i] ?? Stethoscope;
                  return (
                    <article key={title}>
                      <span className="tile-icon">
                        <Icon size={25} strokeWidth={1.6} />
                      </span>
                      <h3>{title}</h3>
                      <p>{desc}</p>
                    </article>
                  );
                })}
              </div>
            </section>
          )}
          {page === "about" && (
            <section className="about" id="about">
              <div className="wrap split grid">
                <div>
                  <div className="mb-4 flex items-center gap-4">
                    <Image
                      alt=""
                      src={basePath + doctor.headshot}
                      width={72}
                      height={72}
                      className="rounded-full border-2 border-white"
                    />
                    <h2>
                      {c.bio} {fullName}
                    </h2>
                  </div>
                  <p>
                    {fullName} {c.bioText} {d.city}
                    {fa ? " است." : "."} {c.bioEnd}
                  </p>
                </div>
                <div className="practice">
                  <h3>{c.office}</h3>
                  <dl>
                    {[
                      [c.specialty, d.specialty],
                      [c.credential, d.fellowship],
                      [c.location, d.city],
                      [c.address, doctor.address[locale]],
                      [c.hours, doctor.hours[locale]],
                      [c.phone, doctor.phone],
                    ]
                      .filter(([, v]) => v)
                      .map(([label, value]) => (
                        <div key={label}>
                          <dt>{label}</dt>
                          <dd>
                            {label === c.phone ? (
                              <a
                                dir="ltr"
                                href={"tel:" + value.replace(/[^+\d]/g, "")}
                              >
                                {value}
                              </a>
                            ) : (
                              value
                            )}
                          </dd>
                        </div>
                      ))}
                  </dl>
                </div>
              </div>
            </section>
          )}
          {page === "appointments" && (
            <>
              <section
                className="wrap split section grid"
                id="appointments"
                aria-labelledby="booking-title"
              >
                <div>
                  <h2 id="booking-title">{c.booking}</h2>
                  <p>{c.bookingIntro}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {doctor.appointments.map((listing) => (
                    <a
                      key={listing.url}
                      className="button secondary"
                      href={listing.url}
                      hrefLang="fa"
                    >
                      {listing[locale]}
                    </a>
                  ))}
                </div>
              </section>
              <section
                className="wrap split section grid border-t border-slate-200"
                id="guide"
              >
                <div>
                  <div className="eyebrow flex items-center gap-2">
                    <ClipboardList size={17} />
                    {c.visit}
                  </div>
                  <h2>{c.faq}</h2>
                </div>
                <div className="faq">
                  {c.questions.map(([q, a]) => (
                    <details key={q}>
                      <summary>
                        {q}
                        <Plus size={18} />
                      </summary>
                      <p>{a}</p>
                    </details>
                  ))}
                </div>
              </section>
            </>
          )}
        </main>
      </div>
      <footer>
        <div className="wrap text-start">
          <div className="grid grid-cols-2 items-start gap-x-6 gap-y-7 md:grid-cols-[1.4fr_1fr_1fr]">
            <div className="col-span-2 md:col-span-1">
              <Brand locale={locale} />
              <p className="mt-4">{d.fellowship}</p>
              <p className="text-slate-600">{d.city}</p>
            </div>
            <nav aria-labelledby="footer-pages">
              <h2 id="footer-pages" className="footer-heading">
                {c.footerPages}
              </h2>
              <ul>
                {(["home", "services", "about", "appointments"] as const).map(
                  (key) => (
                    <li key={key}>
                      <a
                        href={basePath + pagePath(locale, key)}
                        aria-current={page === key ? "page" : undefined}
                      >
                        {c.menu[key]}
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </nav>
            <div>
              <h2 className="footer-heading">{c.booking}</h2>
              <ul>
                {doctor.appointments.map((listing) => (
                  <li key={listing.url}>
                    <a href={listing.url} hrefLang="fa">
                      {listing[locale]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-300 pt-4">
            <a
              className="inline-flex items-center gap-2"
              href={doctor.instagram}
              aria-label={
                fa ? "اینستاگرام دکتر جعفرلو" : "Dr. Jafarlou on Instagram"
              }
            >
              <Instagram size={17} aria-hidden="true" />
              <bdi dir="ltr">@drjafarlou</bdi>
            </a>
            <a
              className="inline-flex items-center gap-2"
              href={basePath + pagePath(other, page)}
              lang={other}
              hrefLang={other}
            >
              <Globe2 size={16} aria-hidden="true" />
              {fa ? "English" : "فارسی"}
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
