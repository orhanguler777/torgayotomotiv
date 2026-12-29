"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Check,
  Copy,
  PaperPlaneTilt,
  WarningCircle,
  CheckCircle,
  WhatsappLogo,
  CalendarBlank,
  ShieldCheck,
} from "@phosphor-icons/react";
import {
  BUSINESS,
  FORM_SERVICE_OPTIONS,
  TIME_SLOTS,
  VEHICLE_BRANDS,
  VEHICLE_MODELS_BY_BRAND,
} from "@/data/site-data";

interface AppointmentSectionProps {
  preselectedServiceId: string | null;
}

function getTodayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function generateOrderCode(): string {
  const d = new Date();
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const rnd = String(Math.floor(1000 + Math.random() * 9000));
  return `TRG-${dd}${mm}-${rnd}`;
}

function formatDateTr(isoDate: string): string {
  if (!isoDate) return "—";
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}.${parts[1]}.${parts[0]}`;
}

function isSunday(isoDate: string): boolean {
  if (!isoDate) return false;
  const [y, m, d] = isoDate.split("-").map(Number);
  if (!y || !m || !d) return false;
  return new Date(y, m - 1, d).getDay() === 0;
}

export function AppointmentSection({
  preselectedServiceId,
}: AppointmentSectionProps) {
  const [orderCode, setOrderCode] = useState("TRG-0000-0000");
  const [minDate, setMinDate] = useState("");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [brand, setBrand] = useState("");
  const [modelSelect, setModelSelect] = useState("");
  const [customModel, setCustomModel] = useState("");
  const [year, setYear] = useState("");
  const [plate, setPlate] = useState("");
  const [km, setKm] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("Fark etmez");
  const [note, setNote] = useState("");
  const [consent, setConsent] = useState(true);

  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successState, setSuccessState] = useState<{
    orderCode: string;
    message: string;
    mode: string;
  } | null>(null);

  useEffect(() => {
    setOrderCode(generateOrderCode());
    setMinDate(getTodayIso());
    const params = new URLSearchParams(window.location.search);
    const serviceFromUrl = params.get("hizmet");
    if (serviceFromUrl) {
      const found = FORM_SERVICE_OPTIONS.find((s) => s.id === serviceFromUrl);
      if (found) {
        setSelectedServices((prev) =>
          prev.includes(found.label) ? prev : [...prev, found.label]
        );
      }
    }
  }, []);

  useEffect(() => {
    if (!preselectedServiceId) return;
    const found = FORM_SERVICE_OPTIONS.find((s) => s.id === preselectedServiceId);
    if (found) {
      setSelectedServices((prev) =>
        prev.includes(found.label) ? prev : [...prev, found.label]
      );
    }
  }, [preselectedServiceId]);

  const availableModels = useMemo(() => {
    if (!brand) return [];
    const list = VEHICLE_MODELS_BY_BRAND[brand] ?? [];
    return [...list].sort((a, b) =>
      a.localeCompare(b, "tr", { numeric: true })
    );
  }, [brand]);

  const isCustomModelMode =
    brand === "Diğer marka" ||
    modelSelect === "__other__" ||
    (brand.length > 0 && availableModels.length === 0);

  const model = isCustomModelMode ? customModel : modelSelect;

  const handleBrandChange = (nextBrand: string) => {
    setBrand(nextBrand);
    setModelSelect("");
    setCustomModel("");
  };

  const sundaySelected = useMemo(() => isSunday(date), [date]);

  const toggleService = (label: string) => {
    setSelectedServices((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const vehicleSummary = useMemo(() => {
    const parts = [brand, model, year].filter((v) => v.trim().length > 0);
    return parts.length > 0 ? parts.join(" ") : "—";
  }, [brand, model, year]);

  const plateKmSummary = useMemo(() => {
    const p = plate.trim().toUpperCase();
    const k = km.trim();
    if (!p && !k) return "—";
    if (p && k) return `${p} · ${k} km`;
    return p || `${k} km`;
  }, [plate, km]);

  const scheduleSummary = useMemo(() => {
    if (!date) return "—";
    return `${formatDateTr(date)} · ${slot}`;
  }, [date, slot]);

  const plainSummaryText = useMemo(() => {
    return [
      `Torgay Otomotiv İş Emri Talebi (${orderCode})`,
      `Müşteri: ${name || "-"}`,
      `Telefon: ${phone || "-"}`,
      email ? `E-posta: ${email}` : null,
      `Araç: ${vehicleSummary}`,
      `Plaka / km: ${plateKmSummary}`,
      `Konu: ${selectedServices.length > 0 ? selectedServices.join(", ") : "-"}`,
      `Tercih: ${scheduleSummary}`,
      note.trim() ? `Not: ${note.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");
  }, [
    orderCode,
    name,
    phone,
    email,
    vehicleSummary,
    plateKmSummary,
    selectedServices,
    scheduleSummary,
    note,
  ]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(plainSummaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim()) {
      setErrorMsg("Lütfen ad soyad bilginizi girin.");
      return;
    }
    if (!phone.trim()) {
      setErrorMsg("Lütfen telefon numaranızı girin.");
      return;
    }
    if (!brand) {
      setErrorMsg("Lütfen araç markasını seçin.");
      return;
    }
    if (selectedServices.length === 0) {
      setErrorMsg("Lütfen en az bir işlem konusu seçin.");
      return;
    }
    if (!date) {
      setErrorMsg("Lütfen tercih ettiğiniz günü seçin.");
      return;
    }
    if (sundaySelected) {
      setErrorMsg(
        "Pazar günleri servisimiz kapalıdır. Lütfen Pazartesi – Cumartesi arası bir gün seçin."
      );
      return;
    }

    setSubmitting(true);
    try {
      const formattedDate = formatDateTr(date);
      const web3Key = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

      if (web3Key) {
        const vehicle = [brand, model, year].filter(Boolean).join(" ");
        const formData = new FormData();
        formData.append("access_key", web3Key);
        formData.append("botcheck", "");
        formData.append(
          "subject",
          `Hayirli Isler, yeni servis randevunuz var [${orderCode}] - ${name.trim()}`
        );
        formData.append("from_name", "Torgay Otomotiv Web");
        if (email.trim()) {
          formData.append("replyto", email.trim());
        }
        formData.append("Is Emri Kodu", orderCode);
        formData.append("Musteri", name.trim());
        formData.append("Telefon", phone.trim());
        formData.append("E-posta", email.trim() || "Belirtilmedi");
        formData.append("Arac", vehicle);
        formData.append("Plaka", plate.trim().toUpperCase() || "Belirtilmedi");
        formData.append("Kilometre", km.trim() ? `${km.trim()} km` : "Belirtilmedi");
        formData.append("Islemler", selectedServices.join(", "));
        formData.append("Tercih Edilen Gun", formattedDate);
        formData.append("Saat Araligi", slot || "Fark etmez");
        formData.append("Musteri Notu", note.trim() || "Ek not birakilmadi.");

        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formData,
        });
        const data = await res.json();

        if (!res.ok || !data.success) {
          setErrorMsg(
            data.message ||
              "Talep gönderilirken bir sorun oluştu. Lütfen tekrar deneyin."
          );
          return;
        }

        setSuccessState({
          orderCode,
          message:
            "Randevu talebiniz e-posta ile servisimize ulaştı. En kısa sürede sizi arayarak saati teyit edeceğiz.",
          mode: "web3forms",
        });
        return;
      }

      const res = await fetch("/api/randevu", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderCode,
          name,
          phone,
          email,
          brand,
          model,
          year,
          plate,
          km,
          services: selectedServices,
          date: formattedDate,
          slot,
          note,
          consent,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Talep gönderilirken bir sorun oluştu.");
        return;
      }

      setSuccessState({
        orderCode: data.orderCode,
        message: data.message,
        mode: data.mode,
      });
    } catch {
      setErrorMsg(
        "Bağlantı hatası oluştu. Lütfen tekrar deneyin veya 0540 445 06 07 üzerinden bizi arayın."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSuccessState(null);
    setErrorMsg(null);
    setOrderCode(generateOrderCode());
    setName("");
    setPhone("");
    setEmail("");
    setBrand("");
    setModelSelect("");
    setCustomModel("");
    setYear("");
    setPlate("");
    setKm("");
    setSelectedServices([]);
    setDate("");
    setSlot("Fark etmez");
    setNote("");
  };

  const whatsappWithDetailsHref = `https://wa.me/905404450607?text=${encodeURIComponent(
    plainSummaryText
  )}`;

  return (
    <section
      id="randevu"
      className="scroll-mt-20 bg-slate-50 py-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Sayfadaki tek bilinçli eyebrow kullanımı */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#1B6BB5]">
            İş Emri Talebi
          </p>
          <h2
            className="mt-2 text-3xl font-extrabold tracking-tight text-[#0D131A] sm:text-4xl"
            style={{ fontFamily: "var(--font-outfit), sans-serif" }}
          >
            İş emrinizi şimdi açalım.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Bu form ödeme almaz, kart bilgisi istemez. Yazdıklarınız düzenli bir
            iş emrine dönüşür ve gönder dediğinizde doğrudan e-posta olarak
            servisimize ulaşır.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Sol: Randevu Formu (7 kolon) */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#0D131A]">
                <CalendarBlank size={18} weight="duotone" className="text-[#1B6BB5]" />
                <span>Servis randevu formu</span>
              </div>
              <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-semibold text-slate-700">
                {orderCode}
              </span>
            </div>

            {successState ? (
              <div className="py-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <CheckCircle size={28} weight="fill" />
                </div>
                <h3
                  className="mt-4 text-2xl font-bold text-[#0D131A]"
                  style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                >
                  Randevu talebiniz alındı
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {successState.message}
                </p>
                <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 font-mono text-xs font-semibold text-[#0D131A]">
                  <span>İş Emri Kodu:</span>
                  <span className="text-[#1B6BB5]">{successState.orderCode}</span>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={whatsappWithDetailsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#1B6BB5] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#145390]"
                  >
                    <WhatsappLogo size={18} weight="bold" />
                    <span>WhatsApp’tan da İlet</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                  >
                    Yeni randevu oluştur
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-8">
                {/* 1. Sizin bilgileriniz */}
                <div>
                  <h3 className="text-sm font-bold text-[#0D131A]">
                    1. Sizin bilgileriniz
                  </h3>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="name"
                        className="text-sm font-medium text-slate-700"
                      >
                        Ad soyad <span className="text-[#1B6BB5]">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Adınız ve soyadınız"
                        className="h-11 rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0D131A] placeholder:text-slate-400 transition-colors hover:border-slate-400"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="phone"
                        className="text-sm font-medium text-slate-700"
                      >
                        Telefon <span className="text-[#1B6BB5]">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="0540 000 00 00"
                        className="h-11 rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0D131A] placeholder:text-slate-400 transition-colors hover:border-slate-400"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5 sm:col-span-2">
                      <label
                        htmlFor="email"
                        className="text-sm font-medium text-slate-700"
                      >
                        E-posta{" "}
                        <span className="text-xs font-normal text-slate-500">
                          (isteğe bağlı)
                        </span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ornek@eposta.com"
                        className="h-11 rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0D131A] placeholder:text-slate-400 transition-colors hover:border-slate-400"
                      />
                    </div>
                  </div>
                </div>

                {/* 2. Araç */}
                <div className="border-t border-slate-100 pt-6">
                  <h3 className="text-sm font-bold text-[#0D131A]">
                    2. Araç bilgileri
                  </h3>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="brand"
                        className="text-sm font-medium text-slate-700"
                      >
                        Marka <span className="text-[#1B6BB5]">*</span>
                      </label>
                      <select
                        id="brand"
                        name="brand"
                        value={brand}
                        onChange={(e) => handleBrandChange(e.target.value)}
                        className="h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm text-[#0D131A] transition-colors hover:border-slate-400"
                      >
                        <option value="">Seçin</option>
                        {VEHICLE_BRANDS.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="model"
                        className="text-sm font-medium text-slate-700"
                      >
                        Model
                      </label>
                      {availableModels.length > 0 ? (
                        <select
                          id="model"
                          name="model"
                          value={modelSelect}
                          onChange={(e) => {
                            setModelSelect(e.target.value);
                            if (e.target.value !== "__other__") {
                              setCustomModel("");
                            }
                          }}
                          className="h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm text-[#0D131A] transition-colors hover:border-slate-400"
                        >
                          <option value="">Model seçin</option>
                          {availableModels.map((m) => (
                            <option key={m} value={m}>
                              {m}
                            </option>
                          ))}
                          <option value="__other__">Diğer (elle yaz)</option>
                        </select>
                      ) : (
                        <input
                          id="model"
                          name="model"
                          type="text"
                          value={customModel}
                          onChange={(e) => setCustomModel(e.target.value)}
                          placeholder={
                            brand
                              ? "Model adını yazın"
                              : "Önce marka seçin veya yazın"
                          }
                          className="h-11 rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0D131A] placeholder:text-slate-400 transition-colors hover:border-slate-400"
                        />
                      )}
                      {availableModels.length > 0 &&
                        modelSelect === "__other__" && (
                          <input
                            id="custom-model"
                            name="customModel"
                            type="text"
                            value={customModel}
                            onChange={(e) => setCustomModel(e.target.value)}
                            placeholder="Aracınızın modelini yazın"
                            className="mt-1 h-11 rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0D131A] placeholder:text-slate-400 transition-colors hover:border-slate-400"
                          />
                        )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="year"
                        className="text-sm font-medium text-slate-700"
                      >
                        Model yılı
                      </label>
                      <input
                        id="year"
                        name="year"
                        type="text"
                        inputMode="numeric"
                        maxLength={4}
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                        placeholder="2020"
                        className="h-11 rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0D131A] placeholder:text-slate-400 transition-colors hover:border-slate-400"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="km"
                        className="text-sm font-medium text-slate-700"
                      >
                        Kilometre
                      </label>
                      <input
                        id="km"
                        name="km"
                        type="text"
                        inputMode="numeric"
                        value={km}
                        onChange={(e) => setKm(e.target.value)}
                        placeholder="84000"
                        className="h-11 rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0D131A] placeholder:text-slate-400 transition-colors hover:border-slate-400"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5 sm:col-span-2">
                      <label
                        htmlFor="plate"
                        className="text-sm font-medium text-slate-700"
                      >
                        Plaka
                      </label>
                      <input
                        id="plate"
                        name="plate"
                        type="text"
                        value={plate}
                        onChange={(e) => setPlate(e.target.value)}
                        placeholder="07 ABC 123"
                        className="h-11 rounded-lg border border-slate-300 bg-white px-3.5 font-mono text-sm uppercase text-[#0D131A] placeholder:font-sans placeholder:normal-case placeholder:text-slate-400 transition-colors hover:border-slate-400"
                      />
                      <p className="text-xs text-slate-500">
                        İsteğe bağlı — geçmiş servis kaydınızı bulmamızı
                        kolaylaştırır.
                      </p>
                    </div>
                  </div>
                </div>

                {/* 3. Hangi konuda */}
                <div className="border-t border-slate-100 pt-6">
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-sm font-bold text-[#0D131A]">
                      3. Hangi konuda <span className="text-[#1B6BB5]">*</span>
                    </h3>
                    <span className="text-xs text-slate-500">
                      Birden fazla seçebilirsiniz
                    </span>
                  </div>

                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {FORM_SERVICE_OPTIONS.map((opt) => {
                      const active = selectedServices.includes(opt.label);
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => toggleService(opt.label)}
                          aria-pressed={active}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium transition-all active:scale-[0.98] ${
                            active
                              ? "border-[#1B6BB5] bg-[#1B6BB5] text-white shadow-sm"
                              : "border-slate-300 bg-white text-slate-700 hover:border-[#1B6BB5]/60 hover:bg-slate-50"
                          }`}
                        >
                          {active && <Check size={14} weight="bold" />}
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 4. Ne zaman */}
                <div className="border-t border-slate-100 pt-6">
                  <h3 className="text-sm font-bold text-[#0D131A]">
                    4. Ne zaman
                  </h3>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="date"
                        className="text-sm font-medium text-slate-700"
                      >
                        Tercih ettiğiniz gün{" "}
                        <span className="text-[#1B6BB5]">*</span>
                      </label>
                      <input
                        id="date"
                        name="date"
                        type="date"
                        min={minDate}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="h-11 rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0D131A] transition-colors hover:border-slate-400"
                      />
                      {sundaySelected && (
                        <p className="text-xs font-medium text-amber-700">
                          Pazar günleri kapalıyız. Pazartesi – Cumartesi arası
                          seçim yapabilirsiniz.
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="slot"
                        className="text-sm font-medium text-slate-700"
                      >
                        Saat aralığı
                      </label>
                      <select
                        id="slot"
                        name="slot"
                        value={slot}
                        onChange={(e) => setSlot(e.target.value)}
                        className="h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm text-[#0D131A] transition-colors hover:border-slate-400"
                      >
                        {TIME_SLOTS.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5 sm:col-span-2">
                      <label
                        htmlFor="note"
                        className="text-sm font-medium text-slate-700"
                      >
                        Eklemek istedikleriniz
                      </label>
                      <textarea
                        id="note"
                        name="note"
                        rows={3}
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Örn. soğukta çalışırken ön taraftan ses geliyor, gösterge panelinde motor arıza lambası yanıyor."
                        className="rounded-lg border border-slate-300 bg-white p-3.5 text-sm text-[#0D131A] placeholder:text-slate-400 transition-colors hover:border-slate-400"
                      />
                    </div>
                  </div>
                </div>

                {/* İletişim izni */}
                <div className="border-t border-slate-100 pt-5">
                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      id="consent"
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 accent-[#1B6BB5]"
                    />
                    <span className="text-xs leading-relaxed text-slate-600">
                      Randevu teyidi ve bakım bilgilendirmeleri için telefon ve
                      WhatsApp üzerinden benimle iletişime geçilmesine izin
                      veriyorum.
                    </span>
                  </label>
                </div>

                {/* Hata mesajı */}
                {errorMsg && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
                  >
                    <WarningCircle size={18} weight="fill" className="mt-0.5 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Gönder & Kopyala butonları */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#1B6BB5] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#145390] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <PaperPlaneTilt size={18} weight="bold" />
                    <span>
                      {submitting
                        ? "Gönderiliyor..."
                        : "Randevu talebini gönder"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 active:scale-[0.98]"
                  >
                    {copied ? (
                      <>
                        <Check size={16} weight="bold" className="text-emerald-600" />
                        <span>Kopyalandı</span>
                      </>
                    ) : (
                      <>
                        <Copy size={16} weight="bold" />
                        <span>Bilgileri kopyala</span>
                      </>
                    )}
                  </button>

                  <span className="text-xs font-medium text-slate-500">
                    Ödeme alınmaz · Saat teyidi bize ait
                  </span>
                </div>
              </form>
            )}
          </div>

          {/* Sağ: Canlı Randevu Özeti Kartı (5 kolon, sticky) */}
          <aside className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <h3
                  className="text-lg font-bold text-[#0D131A]"
                  style={{ fontFamily: "var(--font-outfit), sans-serif" }}
                >
                  Randevu özeti
                </h3>
                <span className="font-mono text-xs font-semibold text-[#1B6BB5]">
                  {orderCode}
                </span>
              </div>

              <dl className="mt-4 divide-y divide-slate-100 text-sm">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="shrink-0 text-slate-500">Müşteri</dt>
                  <dd className="text-right font-semibold text-[#0D131A]">
                    {name.trim() || "—"}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="shrink-0 text-slate-500">Telefon</dt>
                  <dd className="text-right font-mono font-medium text-[#0D131A]">
                    {phone.trim() || "—"}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="shrink-0 text-slate-500">Araç</dt>
                  <dd className="text-right font-semibold text-[#0D131A]">
                    {vehicleSummary}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="shrink-0 text-slate-500">Plaka / km</dt>
                  <dd className="text-right font-mono text-xs font-medium text-slate-700">
                    {plateKmSummary}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="shrink-0 text-slate-500">Konu</dt>
                  <dd className="text-right font-medium text-[#1B6BB5]">
                    {selectedServices.length > 0
                      ? selectedServices.join(", ")
                      : "—"}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="shrink-0 text-slate-500">Tercih</dt>
                  <dd className="text-right font-medium text-[#0D131A]">
                    {scheduleSummary}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 rounded-lg bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
                <div className="flex items-start gap-2">
                  <ShieldCheck
                    size={17}
                    weight="duotone"
                    className="mt-0.5 shrink-0 text-[#1B6BB5]"
                  />
                  <p>
                    Bilgiler siz gönderdiğinizde doğrudan servis e-posta
                    kutumuza düşer. Randevu, tarafımızdan aranarak teyit
                    edildiğinde kesinleşir.
                  </p>
                </div>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <p className="text-xs text-slate-500">
                  Acil bir durum mu var? Bize hemen ulaşın:
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0D131A] transition-colors hover:border-[#1B6BB5] hover:text-[#1B6BB5]"
                  >
                    <span>Ara: {BUSINESS.phoneDisplay}</span>
                  </a>
                  <a
                    href={whatsappWithDetailsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0D131A] transition-colors hover:border-[#1B6BB5] hover:text-[#1B6BB5]"
                  >
                    <WhatsappLogo size={15} weight="bold" className="text-[#1B6BB5]" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
