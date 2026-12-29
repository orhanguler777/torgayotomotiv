"use client";

import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  Clock,
  X,
  CheckCircle,
  CalendarCheck,
} from "@phosphor-icons/react";
import { GUIDE_ARTICLES, type GuideArticle } from "@/data/site-data";

export function GuidesSection() {
  const [activeArticle, setActiveArticle] = useState<GuideArticle | null>(null);

  useEffect(() => {
    if (!activeArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveArticle(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeArticle]);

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
          {/* Öne çıkan ana makale */}
          {featured && (
            <article
              onClick={() => setActiveArticle(featured)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all hover:border-[#1B6BB5]/40 hover:shadow-md hover:shadow-slate-900/5 lg:col-span-7"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0D131A]">
                <img
                  src={featured.image}
                  alt={featured.title}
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
            </article>
          )}

          {/* Sağ tarafta 2 kompakt yatay kart */}
          <div className="grid grid-cols-1 gap-6 lg:col-span-5">
            {secondary.map((article) => (
              <article
                key={article.id}
                onClick={() => setActiveArticle(article)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all hover:border-[#1B6BB5]/40 hover:shadow-md hover:shadow-slate-900/5 sm:flex-row lg:flex-col xl:flex-row"
              >
                <div className="relative aspect-[16/10] shrink-0 overflow-hidden bg-[#0D131A] sm:w-44 lg:w-full xl:w-44">
                  <img
                    src={article.image}
                    alt={article.title}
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
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Makale Okuma Modalı */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-modal-title"
          onClick={() => setActiveArticle(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D131A]/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="relative aspect-[16/8] w-full overflow-hidden bg-[#0D131A]">
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Kapat"
                className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#0D131A]/80 text-white backdrop-blur-sm transition-colors hover:bg-[#0D131A]"
              >
                <X size={18} weight="bold" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1B6BB5]">
                <span>{activeArticle.category}</span>
                <span className="text-slate-300">·</span>
                <span className="text-slate-500">{activeArticle.readTime}</span>
              </div>

              <h3
                id="guide-modal-title"
                className="mt-2 text-2xl font-extrabold tracking-tight text-[#0D131A]"
                style={{ fontFamily: "var(--font-outfit), sans-serif" }}
              >
                {activeArticle.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {activeArticle.excerpt}
              </p>

              <ul className="mt-5 space-y-3">
                {activeArticle.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                  >
                    <CheckCircle
                      size={18}
                      weight="fill"
                      className="mt-0.5 shrink-0 text-[#1B6BB5]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                <p className="max-w-sm text-xs leading-relaxed text-slate-500">
                  {activeArticle.closing}
                </p>
                <a
                  href="#randevu"
                  onClick={() => setActiveArticle(null)}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#1B6BB5] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#145390]"
                >
                  <CalendarCheck size={17} weight="bold" />
                  <span>Randevu Al</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
