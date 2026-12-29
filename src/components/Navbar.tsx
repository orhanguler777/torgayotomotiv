"use client";

import React, { useState } from "react";
import Link from "next/link";
import { List, Phone, X, CalendarCheck } from "@phosphor-icons/react";
import { TorgayLogo } from "./TorgayLogo";
import { BUSINESS } from "@/data/site-data";

const NAV_LINKS = [
  { label: "Hizmetler", href: "/#hizmetler" },
  { label: "Neden Biz", href: "/#neden-biz" },
  { label: "Yorumlar", href: "/#yorumlar" },
  { label: "Rehber", href: "/#rehber" },
  { label: "İletişim", href: "/#iletisim" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 h-[72px] w-full border-b border-white/10 bg-[#0D131A]/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center"
          aria-label="Torgay Otomotiv Ana Sayfa"
        >
          <TorgayLogo variant="dark" className="h-10 w-auto sm:h-11" />
        </Link>

        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label="Ana menü"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/10"
          >
            <Phone size={16} weight="bold" className="text-[#3B93E8]" />
            <span className="font-mono tracking-tight">
              {BUSINESS.phoneDisplay}
            </span>
          </a>

          <Link
            href="/#randevu"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#1B6BB5] px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-[#145390] active:scale-[0.98]"
          >
            <CalendarCheck size={17} weight="bold" />
            <span>Randevu Al</span>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:bg-white/10 lg:hidden"
          aria-label={mobileOpen ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={22} weight="bold" /> : <List size={22} weight="bold" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-b border-white/10 bg-[#0D131A] px-4 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobil menü">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-slate-200 transition-colors hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Phone size={16} weight="bold" className="text-[#3B93E8]" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
            <Link
              href="/#randevu"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1B6BB5] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <CalendarCheck size={17} weight="bold" />
              <span>Randevu Al</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
