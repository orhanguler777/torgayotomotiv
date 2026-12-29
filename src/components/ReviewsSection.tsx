import React from "react";
import { Star, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { BUSINESS, REVIEWS } from "@/data/site-data";

export function ReviewsSection() {
  return (
    <section
      id="yorumlar"
      className="scroll-mt-20 border-t border-slate-200 bg-white py-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <h2
              className="text-3xl font-extrabold tracking-tight text-[#0D131A] sm:text-4xl"
              style={{ fontFamily: "var(--font-outfit), sans-serif" }}
            >
              Müşterilerimizin değerlendirmeleri
            </h2>
            <p className="mt-2.5 text-base text-slate-600">
              Google üzerinde {BUSINESS.reviewCount} yorumun tamamında{" "}
              {BUSINESS.rating} yıldız memnuniyet ortalaması.
            </p>
          </div>

          <a
            href={BUSINESS.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 self-start whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0D131A] transition-colors hover:border-[#1B6BB5] hover:text-[#1B6BB5] sm:self-auto"
          >
            <span>Tüm Google yorumları</span>
            <ArrowUpRight size={16} weight="bold" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {REVIEWS.map((review) => (
            <figure
              key={review.author}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-6"
            >
              <div>
                <div
                  className="flex items-center gap-0.5 text-[#1B6BB5]"
                  aria-label={`${review.rating} üzerinden 5 yıldız`}
                >
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} size={16} weight="fill" />
                  ))}
                </div>
                <blockquote className="mt-3.5 text-sm leading-relaxed text-slate-700">
                  “{review.text}”
                </blockquote>
              </div>

              <figcaption className="mt-5 border-t border-slate-200/80 pt-3.5">
                <p className="text-sm font-bold text-[#0D131A]">
                  {review.author}
                </p>
                <p className="text-xs text-slate-500">{review.meta}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
