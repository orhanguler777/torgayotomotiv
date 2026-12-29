import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  CaretDown,
  CheckCircle,
  Clock,
  MapPin,
  Phone,
  WarningCircle,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";
import { Navbar } from "@/components/Navbar";
import { LocationFooter } from "@/components/LocationFooter";
import { JsonLd } from "@/components/JsonLd";
import {
  BUSINESS,
  GUIDE_ARTICLES,
  SERVICES,
  SITE_URL,
  getServiceBySlug,
} from "@/data/site-data";
import { buildServiceJsonLd } from "@/lib/seo";

export const dynamic = "force-static";
export const dynamicParams = false;

type PageParams = Promise<{ slug: string }>;

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.id }));
}

export async function generateMetadata({
  params,
}: {
  params: PageParams;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  const canonicalPath = `/hizmetler/${service.id}`;
  const ogImage = service.image || "/images/og-torgay-otomotiv.png";

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      url: `${SITE_URL}${canonicalPath}`,
      siteName: BUSINESS.name,
      title: `${service.seoTitle} | ${BUSINESS.name}`,
      description: service.seoDescription,
      images: [
        {
          url: ogImage,
          width: 1344,
          height: 756,
          alt: service.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.seoTitle} | ${BUSINESS.name}`,
      description: service.seoDescription,
      images: [ogImage],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: PageParams;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const otherServices = SERVICES.filter((item) => item.id !== service.id);
  const relatedGuides = GUIDE_ARTICLES.filter((g) =>
    g.relatedServiceIds.includes(service.id)
  );
  const whatsappServiceHref = `https://wa.me/905404450607?text=${encodeURIComponent(
    `Merhaba, Torgay Otomotiv ${service.title} hizmeti hakkında bilgi ve randevu almak istiyorum.`
  )}`;

  return (
    <div className="flex min-h-screen flex-col">
      <JsonLd data={buildServiceJsonLd(service)} />
      <Navbar />

      <main className="flex-1 bg-slate-50">
        {/* Üst Hero Banner */}
        <section className="relative overflow-hidden bg-[#0D131A] text-white">
          {service.image && (
            <div className="absolute inset-0">
              <img
                src={service.image}
                alt={service.imageAlt}
                width={1344}
                height={756}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-center opacity-55"
              />
              <div
                className="absolute inset-0 bg-gradient-to-r from-[#0D131A]/95 via-[#0D131A]/75 to-[#0D131A]/35"
                aria-hidden="true"
              />
            </div>
          )}

          <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
            <nav
              aria-label="İçerik haritası"
              className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-300"
            >
              <Link href="/" className="transition-colors hover:text-white">
                Ana Sayfa
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href="/#hizmetler"
                className="transition-colors hover:text-white"
              >
                Hizmetler
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#60AEFA]">{service.title}</span>
            </nav>

            <h1
              className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl"
              style={{ fontFamily: "var(--font-outfit), sans-serif" }}
            >
              Alanya {service.title}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {service.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={`/?hizmet=${service.id}#randevu`}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#1B6BB5] px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-[#145390] active:scale-[0.98]"
              >
                <CalendarCheck size={18} weight="bold" />
                <span>Bu Hizmet İçin Randevu Al</span>
              </Link>

              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-white/45 hover:bg-white/10 active:scale-[0.98]"
              >
                <Phone size={17} weight="bold" className="text-[#60AEFA]" />
                <span className="font-mono">{BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </section>

        {/* Detay İçeriği + Sticky İletişim Kartı */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Sol: Hizmet Kapsamı, Belirtiler ve SSS */}
            <div className="space-y-8 lg:col-span-7">
              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h2
                  className="text-2xl font-extrabold tracking-tight text-[#0D131A]"
                  style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                >
                  {service.title} kapsamında neler yapıyoruz?
                </h2>
                <ul className="mt-5 space-y-3.5">
                  {service.details.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-slate-700 sm:text-base"
                    >
                      <CheckCircle
                        size={20}
                        weight="fill"
                        className="mt-0.5 shrink-0 text-[#1B6BB5]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h2
                  className="text-2xl font-extrabold tracking-tight text-[#0D131A]"
                  style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                >
                  Ne zaman servise başvurmalısınız?
                </h2>
                <ul className="mt-5 space-y-3">
                  {service.symptoms.map((symptom) => (
                    <li
                      key={symptom}
                      className="flex items-start gap-3 text-sm leading-relaxed text-slate-700 sm:text-base"
                    >
                      <WarningCircle
                        size={20}
                        weight="duotone"
                        className="mt-0.5 shrink-0 text-[#1B6BB5]"
                      />
                      <span>{symptom}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sık Sorulan Sorular (FAQPage JSON-LD ile 1:1 uyumlu) */}
              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h2
                  className="text-2xl font-extrabold tracking-tight text-[#0D131A]"
                  style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                >
                  Sık sorulan sorular
                </h2>
                <div className="mt-5 divide-y divide-slate-200">
                  {service.faq.map((entry, index) => (
                    <details
                      key={entry.question}
                      open={index === 0}
                      className="group py-4 first:pt-0 last:pb-0"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-[#0D131A] transition-colors hover:text-[#1B6BB5] sm:text-base">
                        <span>{entry.question}</span>
                        <CaretDown
                          size={18}
                          weight="bold"
                          className="shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180 group-open:text-[#1B6BB5]"
                        />
                      </summary>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                        {entry.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            </div>

            {/* Sağ: Sticky Randevu & Konum Kartı */}
            <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-5">
              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#1B6BB5]">
                  Alanya Kestel Servis Merkezi
                </p>
                <h2
                  className="mt-2 text-xl font-extrabold text-[#0D131A]"
                  style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                >
                  {service.title} randevusu oluşturun
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Ödeme alınmaz, şeffaf arıza tespiti sonrasında yalnızca
                  onayınızla işleme başlanır.
                </p>

                <div className="mt-5 flex flex-col gap-2.5">
                  <Link
                    href={`/?hizmet=${service.id}#randevu`}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#1B6BB5] px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-[#145390] active:scale-[0.98]"
                  >
                    <CalendarCheck size={18} weight="bold" />
                    <span>Online Randevu Formuna Git</span>
                  </Link>

                  <a
                    href={whatsappServiceHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0D131A] transition-all hover:border-[#1B6BB5] hover:text-[#1B6BB5] active:scale-[0.98]"
                  >
                    <WhatsappLogo
                      size={18}
                      weight="bold"
                      className="text-[#1B6BB5]"
                    />
                    <span>WhatsApp’tan Bilgi Al</span>
                  </a>
                </div>

                <div className="mt-6 space-y-3 border-t border-slate-100 pt-5 text-xs text-slate-600 sm:text-sm">
                  <div className="flex items-start gap-2.5">
                    <MapPin
                      size={18}
                      weight="duotone"
                      className="mt-0.5 shrink-0 text-[#1B6BB5]"
                    />
                    <span>{BUSINESS.address}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock
                      size={18}
                      weight="duotone"
                      className="shrink-0 text-[#1B6BB5]"
                    />
                    <span>{BUSINESS.hoursSummary} · Pazar Kapalı</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone
                      size={18}
                      weight="duotone"
                      className="shrink-0 text-[#1B6BB5]"
                    />
                    <a
                      href={BUSINESS.phoneHref}
                      className="font-mono font-semibold text-[#0D131A] hover:text-[#1B6BB5]"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              {relatedGuides.length > 0 && (
                <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h3
                    className="text-base font-bold text-[#0D131A]"
                    style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                  >
                    İlgili Bakım Rehberleri
                  </h3>
                  <ul className="mt-3.5 space-y-3">
                    {relatedGuides.map((guide) => (
                      <li key={guide.id}>
                        <Link
                          href={`/rehber/${guide.id}`}
                          className="group flex items-start justify-between gap-3 rounded-lg border border-slate-200/80 bg-slate-50/70 p-3.5 transition-colors hover:border-[#1B6BB5]/50 hover:bg-white"
                        >
                          <div>
                            <p className="text-xs font-semibold text-[#1B6BB5]">
                              {guide.category} · {guide.readTime}
                            </p>
                            <p className="mt-1 text-sm font-bold text-[#0D131A] group-hover:text-[#1B6BB5]">
                              {guide.title}
                            </p>
                          </div>
                          <ArrowRight
                            size={16}
                            weight="bold"
                            className="mt-1 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#1B6BB5]"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>

          {/* Diğer Hizmetler — Hub & Spoke İç Linkleme */}
          <div className="mt-14 border-t border-slate-200 pt-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2
                className="text-2xl font-extrabold tracking-tight text-[#0D131A]"
                style={{ fontFamily: "var(--font-outfit), sans-serif" }}
              >
                Diğer Servis Hizmetlerimiz
              </h2>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B6BB5] hover:text-[#145390]"
              >
                <ArrowLeft size={15} weight="bold" />
                <span>Ana sayfaya dön</span>
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {otherServices.map((item) => (
                <Link
                  key={item.id}
                  href={`/hizmetler/${item.id}`}
                  className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-all hover:border-[#1B6BB5]/50 hover:shadow-sm"
                >
                  <div>
                    <h3
                      className="text-base font-bold text-[#0D131A] transition-colors group-hover:text-[#1B6BB5]"
                      style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                    >
                      {item.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1B6BB5]">
                    <span>İncele</span>
                    <ArrowRight
                      size={13}
                      weight="bold"
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <LocationFooter />
    </div>
  );
}
