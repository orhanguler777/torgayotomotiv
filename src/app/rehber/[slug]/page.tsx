import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  CheckCircle,
  Clock,
  Phone,
  Wrench,
} from "@phosphor-icons/react/dist/ssr";
import { Navbar } from "@/components/Navbar";
import { LocationFooter } from "@/components/LocationFooter";
import { JsonLd } from "@/components/JsonLd";
import {
  BUSINESS,
  GUIDE_ARTICLES,
  SERVICES,
  SITE_URL,
  getGuideBySlug,
} from "@/data/site-data";
import { buildGuideJsonLd } from "@/lib/seo";

export const dynamic = "force-static";
export const dynamicParams = false;

type PageParams = Promise<{ slug: string }>;

export function generateStaticParams() {
  return GUIDE_ARTICLES.map((article) => ({ slug: article.id }));
}

export async function generateMetadata({
  params,
}: {
  params: PageParams;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getGuideBySlug(slug);
  if (!article) return {};

  const canonicalPath = `/rehber/${article.id}`;

  return {
    title: article.seoTitle,
    description: article.seoDescription,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "article",
      locale: "tr_TR",
      url: `${SITE_URL}${canonicalPath}`,
      siteName: BUSINESS.name,
      title: `${article.seoTitle} | ${BUSINESS.name}`,
      description: article.seoDescription,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      images: [
        {
          url: article.image,
          width: 1344,
          height: 756,
          alt: article.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${article.seoTitle} | ${BUSINESS.name}`,
      description: article.seoDescription,
      images: [article.image],
    },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: PageParams;
}) {
  const { slug } = await params;
  const article = getGuideBySlug(slug);
  if (!article) notFound();

  const relatedServices = SERVICES.filter((s) =>
    article.relatedServiceIds.includes(s.id)
  );
  const otherGuides = GUIDE_ARTICLES.filter((g) => g.id !== article.id);

  return (
    <div className="flex min-h-screen flex-col">
      <JsonLd data={buildGuideJsonLd(article)} />
      <Navbar />

      <main className="flex-1 bg-slate-50 py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="İçerik haritası"
            className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500"
          >
            <Link href="/" className="transition-colors hover:text-[#1B6BB5]">
              Ana Sayfa
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/#rehber"
              className="transition-colors hover:text-[#1B6BB5]"
            >
              Araç Bakım Rehberi
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#0D131A]">{article.category}</span>
          </nav>

          <article className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0D131A]">
              <img
                src={article.image}
                alt={article.imageAlt}
                width={1344}
                height={756}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <span className="absolute left-4 top-4 rounded-md bg-[#0D131A]/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                {article.category}
              </span>
            </div>

            <div className="p-6 sm:p-10">
              <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-500">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#1B6BB5]">
                  <Clock size={14} weight="bold" />
                  <span>{article.readTime}</span>
                </span>
                <span aria-hidden="true">·</span>
                <time dateTime={article.updatedAt}>Güncelleme: 29.12.2026</time>
                <span aria-hidden="true">·</span>
                <span>Torgay Otomotiv Alanya</span>
              </div>

              <h1
                className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-[#0D131A] sm:text-4xl"
                style={{ fontFamily: "var(--font-outfit), sans-serif" }}
              >
                {article.title}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-slate-700">
                {article.excerpt}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                {article.intro}
              </p>

              <h2
                className="mt-8 text-xl font-bold tracking-tight text-[#0D131A]"
                style={{ fontFamily: "var(--font-outfit), sans-serif" }}
              >
                Dikkat Edilmesi Gereken Temel Noktalar
              </h2>

              <ul className="mt-4 space-y-3.5">
                {article.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-slate-700 sm:text-base"
                  >
                    <CheckCircle
                      size={20}
                      weight="fill"
                      className="mt-0.5 shrink-0 text-[#1B6BB5]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Randevu CTA Kutusu */}
              <div className="mt-9 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
                <p className="text-sm font-medium leading-relaxed text-slate-700">
                  {article.closing}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/?hizmet=${article.relatedServiceIds[0] ?? ""}#randevu`}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#1B6BB5] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#145390] active:scale-[0.98]"
                  >
                    <CalendarCheck size={17} weight="bold" />
                    <span>Online Randevu Al</span>
                  </Link>
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0D131A] transition-all hover:border-[#1B6BB5] hover:text-[#1B6BB5] active:scale-[0.98]"
                  >
                    <Phone size={16} weight="bold" className="text-[#1B6BB5]" />
                    <span className="font-mono">{BUSINESS.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </article>

          {/* İlgili Hizmetler */}
          {relatedServices.length > 0 && (
            <section className="mt-10">
              <h2
                className="text-xl font-extrabold tracking-tight text-[#0D131A]"
                style={{ fontFamily: "var(--font-outfit), sans-serif" }}
              >
                Bu rehberle ilgili hizmetlerimiz
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {relatedServices.map((service) => (
                  <Link
                    key={service.id}
                    href={`/hizmetler/${service.id}`}
                    className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-all hover:border-[#1B6BB5]/50 hover:shadow-sm"
                  >
                    <div>
                      <Wrench
                        size={18}
                        weight="duotone"
                        className="text-[#1B6BB5]"
                      />
                      <h3
                        className="mt-2.5 text-base font-bold text-[#0D131A] group-hover:text-[#1B6BB5]"
                        style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                      >
                        {service.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                        {service.description}
                      </p>
                    </div>
                    <span className="mt-3.5 inline-flex items-center gap-1 text-xs font-semibold text-[#1B6BB5]">
                      <span>Hizmeti incele</span>
                      <ArrowRight
                        size={13}
                        weight="bold"
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Diğer Rehberler */}
          <section className="mt-10 border-t border-slate-200 pt-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2
                className="text-xl font-extrabold tracking-tight text-[#0D131A]"
                style={{ fontFamily: "var(--font-outfit), sans-serif" }}
              >
                Diğer Araç Bakım Rehberleri
              </h2>
              <Link
                href="/#rehber"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B6BB5] hover:text-[#145390]"
              >
                <ArrowLeft size={15} weight="bold" />
                <span>Tüm rehberler</span>
              </Link>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {otherGuides.map((guide) => (
                <Link
                  key={guide.id}
                  href={`/rehber/${guide.id}`}
                  className="group rounded-xl border border-slate-200 bg-white p-5 transition-all hover:border-[#1B6BB5]/50 hover:shadow-sm"
                >
                  <p className="text-xs font-semibold text-[#1B6BB5]">
                    {guide.category} · {guide.readTime}
                  </p>
                  <h3
                    className="mt-1.5 text-base font-bold text-[#0D131A] group-hover:text-[#1B6BB5]"
                    style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                  >
                    {guide.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {guide.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>

      <LocationFooter />
    </div>
  );
}
