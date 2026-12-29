"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { CalendarCheck, Phone, MapPin, Clock } from "@phosphor-icons/react";
import { BUSINESS } from "@/data/site-data";

export function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#0D131A] text-white">
      {/* Arka plan atölye görseli */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-workshop.jpg"
          alt="Torgay Otomotiv modern araç bakım ve arıza tespit atölyesi"
          className="h-full w-full object-cover object-center opacity-85"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0D131A]/85 via-[#0D131A]/45 to-[#0D131A]/10"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0D131A]/80 to-transparent"
          aria-hidden="true"
        />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col justify-between px-4 pb-6 pt-12 sm:px-6 md:pb-7 md:pt-14 lg:px-8 lg:pt-16">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <h1
            className="font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-[54px]"
            style={{ fontFamily: "var(--font-outfit), sans-serif" }}
          >
            Aracınızın bakımını{" "}
            <span className="text-[#4CA3F5]">uzmanına</span> emanet edin.
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-100 drop-shadow-sm sm:text-lg">
            Alanya Kestel’de tüm marka araçlar için periyodik bakım, arıza
            tespiti, şanzıman adaptasyonu ve şeffaf servis hizmeti.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#randevu"
              className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-lg bg-[#1B6BB5] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#1B6BB5]/30 transition-all hover:bg-[#145390] active:scale-[0.98] sm:text-base"
            >
              <CalendarCheck size={19} weight="bold" />
              <span>Randevu Al</span>
            </a>

            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-lg border border-white/30 bg-[#0D131A]/60 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-white/50 hover:bg-[#0D131A]/80 active:scale-[0.98] sm:text-base"
            >
              <Phone size={18} weight="bold" className="text-[#4CA3F5]" />
              <span className="font-mono">{BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </motion.div>

        {/* Alt konum & saat bilgi şeridi */}
        <div className="mt-8 flex flex-col gap-2.5 border-t border-white/20 pt-4 text-xs text-slate-200 sm:flex-row sm:items-center sm:justify-between sm:text-sm">
          <div className="flex items-center gap-2">
            <MapPin size={16} weight="fill" className="shrink-0 text-[#4CA3F5]" />
            <span>{BUSINESS.shortAddress}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={16} weight="fill" className="shrink-0 text-[#4CA3F5]" />
            <span>{BUSINESS.hoursSummary} · Pazar Kapalı</span>
          </div>
        </div>
      </div>
    </section>
  );
}
