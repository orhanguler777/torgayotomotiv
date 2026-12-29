"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  Wrench,
  Cpu,
  GearSix,
  Gauge,
  Disc,
  CircleDashed,
  Snowflake,
  Sparkle,
  ArrowRight,
} from "@phosphor-icons/react";
import { SERVICES, type ServiceItem } from "@/data/site-data";

const ICON_MAP: Record<ServiceItem["icon"], React.ElementType> = {
  wrench: Wrench,
  cpu: Cpu,
  gear: GearSix,
  engine: Gauge,
  disc: Disc,
  tire: CircleDashed,
  snowflake: Snowflake,
  sparkle: Sparkle,
};

interface ServicesSectionProps {
  onSelectService: (serviceId: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const reduceMotion = useReducedMotion();
  const featured = SERVICES.filter((s) => s.featured);
  const standard = SERVICES.filter((s) => !s.featured);

  return (
    <section id="hizmetler" className="scroll-mt-20 bg-slate-50 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            className="text-3xl font-extrabold tracking-tight text-[#0D131A] sm:text-4xl"
            style={{ fontFamily: "var(--font-outfit), sans-serif" }}
          >
            Araç bakım ve onarım hizmetlerimiz
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Periyodik bakımdan beyin tamirine, şanzıman adaptasyonundan oto
            boyaya kadar tüm işlemleri tek merkezde, kurumsal titizlikle
            yapıyoruz.
          </p>
        </div>

        {/* Üst sıra: 2 geniş görsel destekli öne çıkan hizmet kartı (Auto King esintili) */}
        <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {featured.map((service, idx) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <motion.article
                key={service.id}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group relative flex min-h-[290px] flex-col justify-end overflow-hidden rounded-xl bg-[#0D131A] p-6 text-white shadow-sm sm:p-8"
              >
                {service.image && (
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    width={1344}
                    height={756}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-center opacity-75 transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0D131A]/95 via-[#0D131A]/60 to-[#0D131A]/10"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#1B6BB5] text-white">
                    <Icon size={22} weight="bold" />
                  </div>
                  <h3
                    className="text-2xl font-bold tracking-tight text-white"
                    style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                  >
                    <Link
                      href={`/hizmetler/${service.id}`}
                      className="transition-colors hover:text-[#60AEFA]"
                    >
                      {service.title}
                    </Link>
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-200">
                    {service.description}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                    <button
                      type="button"
                      onClick={() => onSelectService(service.id)}
                      className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#60AEFA] transition-colors hover:text-white active:scale-[0.98]"
                    >
                      <span>Bu hizmet için randevu oluştur</span>
                      <ArrowRight
                        size={16}
                        weight="bold"
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </button>
                    <Link
                      href={`/hizmetler/${service.id}`}
                      className="whitespace-nowrap text-xs font-medium text-slate-300 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
                    >
                      Detaylı bilgi
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Alt sıra: 6 görsel destekli profesyonel hizmet kartı (3x2 grid, Auto King tarzı) */}
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {standard.map((service, idx) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <motion.article
                key={service.id}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: (idx % 3) * 0.06 }}
                className="group relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-xl bg-[#0D131A] p-6 text-white shadow-sm"
              >
                {service.image && (
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    width={1344}
                    height={756}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-center opacity-75 transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0D131A]/95 via-[#0D131A]/60 to-[#0D131A]/10"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <div className="mb-3.5 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#1B6BB5] text-white">
                    <Icon size={20} weight="bold" />
                  </div>
                  <h3
                    className="text-xl font-bold tracking-tight text-white"
                    style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                  >
                    <Link
                      href={`/hizmetler/${service.id}`}
                      className="transition-colors hover:text-[#60AEFA]"
                    >
                      {service.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">
                    {service.description}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <button
                      type="button"
                      onClick={() => onSelectService(service.id)}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#60AEFA] transition-colors hover:text-white active:scale-[0.98]"
                    >
                      <span>Randevuya ekle</span>
                      <ArrowRight
                        size={15}
                        weight="bold"
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </button>
                    <Link
                      href={`/hizmetler/${service.id}`}
                      className="whitespace-nowrap text-xs font-medium text-slate-300 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
                    >
                      Detaylı bilgi
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
