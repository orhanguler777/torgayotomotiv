import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import { SITE_URL } from "@/data/site-data";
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

const GTM_ID = "GTM-TD4B97S2";

export const viewport: Viewport = {
  themeColor: "#0D131A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Torgay Otomotiv | Alanya Oto Tamir ve Bakım Servisi",
    template: "%s | Torgay Otomotiv",
  },
  description:
    "Alanya Kestel'de tüm marka araçlar için periyodik bakım, arıza tespiti, beyin tamiri, şanzıman adaptasyonu ve klima servisi. Hemen online randevu alın.",
  keywords: [
    "Torgay Otomotiv",
    "Alanya oto tamir",
    "Alanya oto servis",
    "Kestel oto servis",
    "Alanya periyodik bakım",
    "Alanya arıza tespit",
    "Alanya şanzıman adaptasyonu",
    "Alanya beyin tamiri",
    "Alanya oto klima bakımı",
  ],
  authors: [{ name: "Torgay Otomotiv", url: SITE_URL }],
  creator: "Torgay Otomotiv",
  publisher: "Torgay Otomotiv",
  category: "automotive",
  manifest: "/manifest.webmanifest",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: SITE_URL,
    siteName: "Torgay Otomotiv",
    title: "Torgay Otomotiv | Alanya Oto Tamir ve Bakım Servisi",
    description:
      "Alanya Kestel'de tüm marka araçlar için periyodik bakım, arıza tespiti, beyin tamiri, şanzıman adaptasyonu ve klima servisi. Hemen online randevu alın.",
    images: [
      {
        url: "/images/og-torgay-otomotiv.png",
        width: 1200,
        height: 630,
        alt: "Torgay Otomotiv — Alanya Kestel Oto Tamir, Bakım ve Arıza Tespit Servisi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Torgay Otomotiv | Alanya Oto Tamir ve Bakım Servisi",
    description:
      "Alanya Kestel'de tüm marka araçlar için periyodik bakım, arıza tespiti, beyin tamiri ve şanzıman adaptasyonu. Online randevu alın.",
    images: ["/images/og-torgay-otomotiv.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "zJkVs4_KIgTiSl66ZfjLRhbh3P3t2QUm0tkJxr3YqHc",
  },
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
      <body className="min-h-screen bg-slate-50 text-[#0D131A] selection:bg-[#1B6BB5] selection:text-white">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <Script id="gtm-init" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        {children}
      </body>
    </html>
  );
}
