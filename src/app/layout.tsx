import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin", "latin-ext"],
  variable: "--font-outfit",
  weight: ["600", "700", "800", "900"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Torgay Otomotiv | Alanya Oto Tamir, Bakım ve Arıza Tespit Servisi",
  description:
    "Alanya Kestel'de tüm marka araçlar için periyodik bakım, arıza tespiti, beyin tamiri, şanzıman adaptasyonu, fren, klima, lastik balans ve oto boya hizmetleri. Online servis randevusu alın.",
  keywords: [
    "Torgay Otomotiv",
    "Alanya oto tamir",
    "Kestel oto servis",
    "Alanya periyodik bakım",
    "Alanya arıza tespit",
    "Alanya şanzıman adaptasyonu",
    "Alanya beyin tamiri",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${outfit.variable} ${jakarta.variable}`}
    >
      <head>
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-TD4B97S2"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
      </head>
      <body className="min-h-screen bg-slate-50 text-[#0D131A] selection:bg-[#1B6BB5] selection:text-white">
        {children}
      </body>
    </html>
  );
}
