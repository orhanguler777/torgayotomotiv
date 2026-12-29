import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowLeft,
  CalendarCheck,
  Phone,
  Wrench,
} from "@phosphor-icons/react/dist/ssr";
import { Navbar } from "@/components/Navbar";
import { LocationFooter } from "@/components/LocationFooter";
import { BUSINESS } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Sayfa Bulunamadı (404)",
  description:
    "Aradığınız sayfa bulunamadı. Torgay Otomotiv Alanya oto tamir, bakım hizmetleri ve online servis randevusuna ana sayfadan ulaşabilirsiniz.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex flex-1 items-center justify-center bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-10">
          <span className="inline-flex items-center gap-2 rounded-lg bg-[#E8F2FC] px-3 py-1 font-mono text-xs font-bold tracking-wider text-[#1B6BB5]">
            HATA 404
          </span>

          <h1
            className="mt-4 text-3xl font-extrabold tracking-tight text-[#0D131A] sm:text-4xl"
            style={{ fontFamily: "var(--font-outfit), sans-serif" }}
          >
            Aradığınız sayfa bulunamadı
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Bağlantı değişmiş veya sayfa kaldırılmış olabilir. Ana sayfaya
            dönebilir, hizmetlerimizi inceleyebilir ya da doğrudan online servis
            randevusu oluşturabilirsiniz.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#1B6BB5] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#145390] active:scale-[0.98]"
            >
              <ArrowLeft size={17} weight="bold" />
              <span>Ana Sayfaya Dön</span>
            </Link>

            <Link
              href="/#randevu"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0D131A] transition-all hover:border-[#1B6BB5] hover:text-[#1B6BB5] active:scale-[0.98]"
            >
              <CalendarCheck size={17} weight="bold" className="text-[#1B6BB5]" />
              <span>Randevu Al</span>
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-slate-100 pt-5 text-sm">
            <Link
              href="/#hizmetler"
              className="inline-flex items-center gap-1.5 font-medium text-slate-600 transition-colors hover:text-[#1B6BB5]"
            >
              <Wrench size={15} weight="bold" className="text-[#1B6BB5]" />
              <span>Tüm Hizmetler</span>
            </Link>

            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#0D131A] transition-colors hover:text-[#1B6BB5]"
            >
              <Phone size={15} weight="bold" className="text-[#1B6BB5]" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </main>
      <LocationFooter />
    </div>
  );
}
