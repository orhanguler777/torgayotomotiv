import React from "react";
import {
  CheckCircle,
  CreditCard,
  Coffee,
  ClipboardText,
  CalendarCheck,
} from "@phosphor-icons/react";
import { BUSINESS } from "@/data/site-data";

const PILLARS = [
  {
    icon: ClipboardText,
    title: "Net arıza tespiti, gereksiz işlem yok",
    description:
      "Aracınızdaki sorunu açıkça anlatır, yalnızca gerçekten ihtiyaç duyulan bakım ve onarımları onayınızla gerçekleştiririz.",
  },
  {
    icon: CheckCircle,
    title: "Söz verilen zamanda temiz teslim",
    description:
      "İş emri oluşturulduğu andan teslimata kadar süreç planlı ilerler; aracınız belirtilen saatte hazır olur.",
  },
  {
    icon: Coffee,
    title: "Klimalı ve içecek servisli bekleme salonu",
    description:
      "Aracınızın bakımı yapılırken serin, konforlu bekleme salonumuzda çay ve kahve ikramımızla dinlenebilirsiniz.",
  },
  {
    icon: CreditCard,
    title: "Kredi kartı ve banka kartı kolaylığı",
    description:
      "Tüm bakım ve onarım işlemlerinizde kredi kartı veya banka kartı ile güvenli ödeme imkânı sunuyoruz.",
  },
];

export function WhyUsSection() {
  return (
    <section
      id="neden-biz"
      className="scroll-mt-20 border-y border-slate-200 bg-white py-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Sol: Görsel blok */}
          <div className="relative lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#0D131A]">
              <img
                src="/images/service-detailing.jpg"
                alt="Alanya Kestel Torgay Otomotiv pasta cila ve profesyonel araç bakım atölyesi"
                width={1344}
                height={756}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Google Müşteri Memnuniyeti
                </p>
                <p
                  className="mt-0.5 text-2xl font-extrabold text-[#0D131A]"
                  style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                >
                  {BUSINESS.rating} / 5{" "}
                  <span className="text-sm font-medium text-slate-500">
                    ({BUSINESS.reviewCount} yorum)
                  </span>
                </p>
              </div>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0D131A] transition-colors hover:border-[#1B6BB5] hover:text-[#1B6BB5]"
              >
                Yorumları Gör
              </a>
            </div>
          </div>

          {/* Sağ: Değer önerisi */}
          <div className="lg:col-span-7">
            <h2
              className="text-3xl font-extrabold tracking-tight text-[#0D131A] sm:text-4xl"
              style={{ fontFamily: "var(--font-outfit), sans-serif" }}
            >
              Kurumsal disiplin, samimi servis yaklaşımı
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
              Alanya Kestel’deki servisimizde her araca kendi aracımız gibi
              özen gösteriyor, teknik yetkinliği şeffaf iletişimle
              birleştiriyoruz.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E8F2FC] text-[#1B6BB5]">
                      <Icon size={20} weight="duotone" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#0D131A]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-9">
              <a
                href="#randevu"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#1B6BB5] px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-[#145390] active:scale-[0.98]"
              >
                <CalendarCheck size={18} weight="bold" />
                <span>Randevu Al</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
