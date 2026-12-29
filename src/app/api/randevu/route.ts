import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export interface AppointmentPayload {
  orderCode: string;
  name: string;
  phone: string;
  email?: string;
  brand: string;
  model?: string;
  year?: string;
  plate?: string;
  km?: string;
  services: string[];
  date: string;
  slot?: string;
  note?: string;
  consent: boolean;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function buildEmailHtml(data: AppointmentPayload): string {
  const vehicle = [data.brand, data.model, data.year]
    .filter(Boolean)
    .join(" ");
  const cleanPhone = data.phone.replace(/\D/g, "");
  const waNumber = cleanPhone.startsWith("90")
    ? cleanPhone
    : cleanPhone.startsWith("0")
      ? `90${cleanPhone.slice(1)}`
      : `90${cleanPhone}`;

  return `
<!DOCTYPE html>
<html lang="tr">
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:24px;background:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0d131a;">
  <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e2e8f0;">
    <div style="background:#0d131a;padding:20px 24px;color:#ffffff;">
      <div style="font-size:12px;letter-spacing:1.2px;text-transform:uppercase;color:#60aefa;font-weight:700;">
        Torgay Otomotiv · ${escapeHtml(data.orderCode)}
      </div>
      <div style="font-size:20px;font-weight:800;margin-top:4px;">
        Hayırlı İşler, yeni bir servis randevunuz var
      </div>
    </div>

    <div style="padding:24px;">
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <tr>
          <td style="padding:10px 0;color:#64748b;width:36%;border-bottom:1px solid #f1f5f9;">Müşteri</td>
          <td style="padding:10px 0;font-weight:700;border-bottom:1px solid #f1f5f9;">${escapeHtml(data.name)}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;color:#64748b;border-bottom:1px solid #f1f5f9;">Telefon</td>
          <td style="padding:10px 0;font-weight:700;border-bottom:1px solid #f1f5f9;">
            <a href="tel:${escapeHtml(data.phone)}" style="color:#1b6bb5;text-decoration:none;">${escapeHtml(data.phone)}</a>
          </td>
        </tr>
        ${
          data.email
            ? `<tr>
          <td style="padding:10px 0;color:#64748b;border-bottom:1px solid #f1f5f9;">E-posta</td>
          <td style="padding:10px 0;border-bottom:1px solid #f1f5f9;">${escapeHtml(data.email)}</td>
        </tr>`
            : ""
        }
        <tr>
          <td style="padding:10px 0;color:#64748b;border-bottom:1px solid #f1f5f9;">Araç</td>
          <td style="padding:10px 0;font-weight:700;border-bottom:1px solid #f1f5f9;">${escapeHtml(vehicle)}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;color:#64748b;border-bottom:1px solid #f1f5f9;">Plaka / Km</td>
          <td style="padding:10px 0;border-bottom:1px solid #f1f5f9;">${escapeHtml(data.plate || "Belirtilmedi")} / ${escapeHtml(data.km ? `${data.km} km` : "Belirtilmedi")}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;color:#64748b;border-bottom:1px solid #f1f5f9;">Talep Edilen İşlemler</td>
          <td style="padding:10px 0;font-weight:700;color:#1b6bb5;border-bottom:1px solid #f1f5f9;">${escapeHtml(data.services.join(", "))}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;color:#64748b;border-bottom:1px solid #f1f5f9;">Tercih Edilen Tarih</td>
          <td style="padding:10px 0;font-weight:700;border-bottom:1px solid #f1f5f9;">${escapeHtml(data.date)} (${escapeHtml(data.slot || "Fark etmez")})</td>
        </tr>
        <tr>
          <td style="padding:10px 0;color:#64748b;vertical-align:top;">Müşteri Notu</td>
          <td style="padding:10px 0;line-height:1.5;">${escapeHtml(data.note || "Ek not bırakılmadı.")}</td>
        </tr>
      </table>

      <div style="margin-top:20px;padding-top:16px;border-top:1px solid #e2e8f0;">
        <a href="https://wa.me/${waNumber}" style="display:inline-block;background:#1b6bb5;color:#ffffff;text-decoration:none;padding:10px 16px;border-radius:8px;font-weight:600;font-size:13px;">
          Müşteriye WhatsApp’tan Dönüş Yap
        </a>
      </div>
    </div>
  </div>
</body>
</html>
  `.trim();
}

function buildEmailText(data: AppointmentPayload): string {
  const vehicle = [data.brand, data.model, data.year]
    .filter(Boolean)
    .join(" ");
  return [
    `Hayırlı İşler, yeni bir servis randevunuz var`,
    `İş Emri Kodu: ${data.orderCode}`,
    `----------------------------------------`,
    `Musteri: ${data.name}`,
    `Telefon: ${data.phone}`,
    data.email ? `E-posta: ${data.email}` : null,
    `Arac: ${vehicle}`,
    `Plaka: ${data.plate || "-"}`,
    `Kilometre: ${data.km ? `${data.km} km` : "-"}`,
    `Konu: ${data.services.join(", ")}`,
    `Tercih: ${data.date} (${data.slot || "Fark etmez"})`,
    `Not: ${data.note || "-"}`,
    `Iletisim Izni: ${data.consent ? "Evet" : "Hayir"}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<AppointmentPayload>;

    if (!body.name?.trim()) {
      return NextResponse.json(
        { ok: false, error: "Lütfen ad soyad bilginizi girin." },
        { status: 400 }
      );
    }
    if (!body.phone?.trim()) {
      return NextResponse.json(
        { ok: false, error: "Lütfen geçerli bir telefon numarası girin." },
        { status: 400 }
      );
    }
    if (!body.brand?.trim()) {
      return NextResponse.json(
        { ok: false, error: "Lütfen araç markasını seçin." },
        { status: 400 }
      );
    }
    if (!Array.isArray(body.services) || body.services.length === 0) {
      return NextResponse.json(
        { ok: false, error: "Lütfen en az bir işlem konusu seçin." },
        { status: 400 }
      );
    }
    if (!body.date?.trim()) {
      return NextResponse.json(
        { ok: false, error: "Lütfen tercih ettiğiniz günü seçin." },
        { status: 400 }
      );
    }

    const payload: AppointmentPayload = {
      orderCode: body.orderCode?.trim() || `TRG-${Date.now().toString().slice(-4)}`,
      name: body.name.trim(),
      phone: body.phone.trim(),
      email: body.email?.trim() || undefined,
      brand: body.brand.trim(),
      model: body.model?.trim() || undefined,
      year: body.year?.trim() || undefined,
      plate: body.plate?.trim().toUpperCase() || undefined,
      km: body.km?.trim() || undefined,
      services: body.services,
      date: body.date.trim(),
      slot: body.slot?.trim() || "Fark etmez",
      note: body.note?.trim() || undefined,
      consent: Boolean(body.consent),
    };

    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const recipient =
      process.env.RECIPIENT_EMAIL || smtpUser || "iletisim@torgayotomotiv.com";

    const subject = `Hayırlı İşler, yeni bir servis randevunuz var [${payload.orderCode}] - ${payload.name} (${payload.brand})`;
    const text = buildEmailText(payload);
    const html = buildEmailHtml(payload);

    // 1. Öncelik: SMTP bilgileri (.env.local) tanımlıysa doğrudan SMTP ile gönder
    if (smtpHost && smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: Number(process.env.SMTP_PORT || 465),
        secure: process.env.SMTP_SECURE !== "false",
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"Torgay Otomotiv Web" <${smtpUser}>`,
        to: recipient,
        replyTo: payload.email || undefined,
        subject,
        text,
        html,
      });

      return NextResponse.json({
        ok: true,
        mode: "smtp",
        orderCode: payload.orderCode,
        message:
          "Randevu talebiniz e-posta ile servisimize ulaştı. En kısa sürede sizi arayarak saati teyit edeceğiz.",
      });
    }

    // 2. Öncelik: Web3Forms Access Key tanımlıysa anında ve güvenilir şekilde gönder
    const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY;
    if (web3FormsKey) {
      const vehicle = [payload.brand, payload.model, payload.year]
        .filter(Boolean)
        .join(" ");

      const w3Res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject,
          from_name: "Torgay Otomotiv Web",
          ...(payload.email ? { replyto: payload.email } : {}),
          "İş Emri Kodu": payload.orderCode,
          Müşteri: payload.name,
          Telefon: payload.phone,
          "E-posta": payload.email || "Belirtilmedi",
          Araç: vehicle,
          Plaka: payload.plate || "Belirtilmedi",
          Kilometre: payload.km ? `${payload.km} km` : "Belirtilmedi",
          "Talep Edilen İşlemler": payload.services.join(", "),
          "Tercih Edilen Gün": payload.date,
          "Saat Aralığı": payload.slot || "Fark etmez",
          "Müşteri Notu": payload.note || "Ek not bırakılmadı.",
        }),
      });

      const w3Data = (await w3Res.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;

      if (!w3Res.ok || !w3Data?.success) {
        console.error("Web3Forms hatası:", w3Res.status, w3Data);
        return NextResponse.json(
          {
            ok: false,
            error:
              "E-posta gönderilemedi. Lütfen tekrar deneyin veya 0540 445 06 07 üzerinden bizi arayın.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        mode: "web3forms",
        orderCode: payload.orderCode,
        message:
          "Randevu talebiniz e-posta ile servisimize ulaştı. En kısa sürede sizi arayarak saati teyit edeceğiz.",
      });
    }

    // SMTP veya Web3Forms henüz girilmediyse önizleme modunda logla
    console.info(
      "\n=== [TORGAY OTOMOTİV E-POSTA ÖNİZLEME] ===\n" +
        text +
        "\n==========================================\n"
    );

    return NextResponse.json({
      ok: true,
      mode: "preview",
      orderCode: payload.orderCode,
      message:
        "Randevu iş emriniz oluşturuldu. Canlı e-posta gönderimi için WEB3FORMS_ACCESS_KEY veya SMTP bilgilerini .env.local dosyasına ekleyin.",
    });
  } catch (error) {
    console.error("Randevu API hatası:", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Talep gönderilirken bir hata oluştu. Lütfen tekrar deneyin veya 0540 445 06 07 üzerinden bizi arayın.",
      },
      { status: 500 }
    );
  }
}
