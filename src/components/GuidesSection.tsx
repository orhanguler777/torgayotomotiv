import React from "react";
import Link from "next/link";
import { ArrowRight, Clock } from "@phosphor-icons/react/dist/ssr";
import { GUIDE_ARTICLES } from "@/data/site-data";

export function GuidesSection() {
  const [featured, ...secondary] = GUIDE_ARTICLES;

  return (
    <section
      id="rehber"
      className="scroll-mt-20 border-t border-slate-200 bg-slate-50 py-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            className="text-3xl font-extrabold tracking-tight text-[#0D131A] sm:text-4xl"
            style={{ fontFamily: "var(--font-outfit), sans-serif" }}
          >
            Araç Bakım Rehberi
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-slate-600">
            Aracınızın ömrünü uzatan bakım ipuçları, arıza belirtileri ve
            mevsimsel kontrol önerileri.
          </p>
        </div>

        {/* Asimetrik editoryal grid: Sol geniş öne çıkan yazı (7 kolon) + Sağ 2 yatay kart (5 kolon) */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {featured && (
            <article className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all hover:border-[#1B6BB5]/40 hover:shadow-md hover:shadow-slate-900/5 lg:col-span-7">
              <Link
                href={`/rehber/${featured.id}`}
                className="flex flex-1 flex-col"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0D131A]">
                  <img
                    src={featured.image}
                    alt={featured.imageAlt}
                    width={1344}
                    height={756}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-md bg-[#0D131A]/85 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                    {featured.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Clock size={14} weight="bold" className="text-[#1B6BB5]" />
                      <span>{featured.readTime}</span>
                    </div>
                    <h3
                      className="mt-2 text-xl font-bold leading-snug tracking-tight text-[#0D131A] transition-colors group-hover:text-[#1B6BB5] sm:text-2xl"
                      style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                    >
                      {featured.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {featured.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B6BB5]">
                    <span>Rehberi oku</span>
                    <ArrowRight
                      size={15}
                      weight="bold"
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </div>
                </div>
              </Link>
            </article>
          )}

          <div className="grid grid-cols-1 gap-6 lg:col-span-5">
            {secondary.map((article) => (
              <article
                key={article.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all hover:border-[#1B6BB5]/40 hover:shadow-md hover:shadow-slate-900/5"
              >
                <Link
                  href={`/rehber/${article.id}`}
                  className="flex flex-1 flex-col sm:flex-row lg:flex-col xl:flex-row"
                >
                  <div className="relative aspect-[16/10] shrink-0 overflow-hidden bg-[#0D131A] sm:w-44 lg:w-full xl:w-44">
                    <img
                      src={article.image}
                      alt={article.imageAlt}
                      width={1344}
                      height={756}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                        <span className="font-semibold text-[#1B6BB5]">
                          {article.category}
                        </span>
                        <span>·</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3
                        className="mt-1.5 text-base font-bold leading-snug text-[#0D131A] transition-colors group-hover:text-[#1B6BB5]"
                        style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                      >
                        {article.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="mt-3.5 inline-flex items-center gap-1 text-xs font-semibold text-[#1B6BB5]">
                      <span>Rehberi oku</span>
                      <ArrowRight
                        size={13}
                        weight="bold"
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
