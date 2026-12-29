import React from "react";
import { Star, ShieldCheck, Clock, Coffee } from "@phosphor-icons/react/dist/ssr";
import { BUSINESS } from "@/data/site-data";

const TRUST_ITEMS = [
  {
    icon: Star,
    value: `${BUSINESS.rating} / 5`,
    label: `${BUSINESS.reviewCount} doğrulanmış Google yorumu`,
  },
  {
    icon: ShieldCheck,
    value: "Tüm Markalar",
    label: "Kurumsal işçilik ve şeffaf tespit",
  },
  {
    icon: Clock,
    value: "09:00 – 17:00",
    label: "Pazartesi – Cumartesi kesintisiz",
  },
  {
    icon: Coffee,
    value: "Bekleme Salonu",
    label: "Klimalı ve içecek servisli konfor alanı",
  },
];

export function TrustStrip() {
  return (
    <section
      aria-label="Öne çıkan servis bilgileri"
      className="border-b border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.value}
                className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/80 px-4 py-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E8F2FC] text-[#1B6BB5]">
                  <Icon size={21} weight="duotone" />
                </div>
                <div>
                  <p
                    className="text-lg font-bold tracking-tight text-[#0D131A]"
                    style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                  >
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                    {item.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
