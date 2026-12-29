import React from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Clock,
  NavigationArrow,
  InstagramLogo,
  WhatsappLogo,
  EnvelopeSimple,
} from "@phosphor-icons/react/dist/ssr";
import { BUSINESS, SERVICES } from "@/data/site-data";
import { TorgayLogo } from "./TorgayLogo";

export function LocationFooter() {
  return (
    <>
      <section
        id="iletisim"
        className="scroll-mt-20 border-t border-slate-200 bg-white py-14 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2
              className="text-3xl font-extrabold tracking-tight text-[#0D131A] sm:text-4xl"
              style={{ fontFamily: "var(--font-outfit), sans-serif" }}
            >
              Konum ve çalışma saatleri
            </h2>
            <p className="mt-2.5 text-base text-slate-600">
              Alanya Kestel Merines Caddesi üzerindeki servisimize kolayca
              ulaşabilirsiniz.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* İletişim bilgileri ve saatler */}
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5">
              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    size={21}
                    weight="duotone"
                    className="mt-0.5 shrink-0 text-[#1B6BB5]"
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Adres
                    </p>
                    <p className="mt-1 text-sm font-medium leading-relaxed text-[#0D131A]">
                      {BUSINESS.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone
                    size={21}
                    weight="duotone"
                    className="mt-0.5 shrink-0 text-[#1B6BB5]"
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Telefon
                    </p>
                    <a
                      href={BUSINESS.phoneHref}
                      className="mt-1 inline-block font-mono text-base font-bold text-[#0D131A] transition-colors hover:text-[#1B6BB5]"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock
                    size={21}
                    weight="duotone"
                    className="mt-0.5 shrink-0 text-[#1B6BB5]"
                  />
                  <div className="w-full">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Çalışma Saatleri
                    </p>
                    <ul className="mt-2 space-y-1.5 text-sm">
                      {BUSINESS.hours.map((row) => (
                        <li
                          key={row.day}
                          className="flex items-center justify-between border-b border-slate-100 pb-1 last:border-0"
                        >
                          <span className="text-slate-600">{row.day}</span>
                          <span
                            className={`font-mono text-xs font-semibold ${
                              row.open ? "text-[#0D131A]" : "text-slate-400"
                            }`}
                          >
                            {row.time}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#1B6BB5] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#145390]"
                >
                  <NavigationArrow size={17} weight="bold" />
                  <span>Yol Tarifi Al</span>
                </a>
                <a
                  href={BUSINESS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0D131A] transition-colors hover:border-[#1B6BB5] hover:text-[#1B6BB5]"
                >
                  <WhatsappLogo size={17} weight="bold" className="text-[#1B6BB5]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Google Maps Gömülü Harita */}
            <div className="min-h-[380px] overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-7">
              <iframe
                title="Torgay Otomotiv Google Harita Konumu"
                src={BUSINESS.mapsEmbedUrl}
                className="h-full min-h-[380px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#0D131A] text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Link href="/" aria-label="Torgay Otomotiv Ana Sayfa">
                <TorgayLogo variant="dark" lazy className="h-11 w-auto" />
              </Link>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
                Alanya Kestel’de tüm marka araçlar için periyodik bakım, arıza
                tespiti, beyin tamiri, şanzıman adaptasyonu ve kaporta-boya
                hizmetleri.
              </p>
            </div>

            <div className="lg:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-white">
                Hizmetlerimiz
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <Link
                      href={`/hizmetler/${service.id}`}
                      className="transition-colors hover:text-white"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-white">
                Hızlı Bağlantılar
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link href="/#hizmetler" className="transition-colors hover:text-white">
                    Tüm Hizmetler
                  </Link>
                </li>
                <li>
                  <Link href="/#neden-biz" className="transition-colors hover:text-white">
                    Neden Biz?
                  </Link>
                </li>
                <li>
                  <Link href="/#randevu" className="transition-colors hover:text-white">
                    Online Randevu
                  </Link>
                </li>
                <li>
                  <Link href="/#yorumlar" className="transition-colors hover:text-white">
                    Müşteri Yorumları
                  </Link>
                </li>
                <li>
                  <Link href="/#rehber" className="transition-colors hover:text-white">
                    Bakım Rehberi
                  </Link>
                </li>
              </ul>
            </div>

            <div className="min-w-0 lg:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-white">
                İletişim
              </p>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center gap-2 transition-colors hover:text-white"
                  >
                    <Phone size={16} weight="bold" className="text-[#3B93E8]" />
                    <span className="font-mono">{BUSINESS.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                    <a
                      href={`mailto:${BUSINESS.email}`}
                      className="inline-flex max-w-full items-center gap-2 break-all transition-colors hover:text-white"
                    >
                      <EnvelopeSimple size={16} weight="bold" className="shrink-0 text-[#3B93E8]" />
                      <span>{BUSINESS.email}</span>
                    </a>
                </li>
                <li>
                  <a
                    href={BUSINESS.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-white"
                  >
                    <InstagramLogo size={16} weight="bold" className="text-[#3B93E8]" />
                    <span>@torgayotomotiv</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
            <p>© {new Date().getFullYear()} Torgay Otomotiv. Tüm hakları saklıdır.</p>
            <p>Kestel, Alanya / Antalya</p>
          </div>
        </div>
      </footer>
    </>
  );
}
