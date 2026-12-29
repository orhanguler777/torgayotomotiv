import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Torgay Otomotiv — Alanya Oto Tamir ve Bakım Servisi",
    short_name: "Torgay Otomotiv",
    description:
      "Alanya Kestel'de tüm marka araçlar için periyodik bakım, arıza tespiti, beyin tamiri, şanzıman adaptasyonu ve klima servisi.",
    start_url: "/",
    display: "standalone",
    background_color: "#0D131A",
    theme_color: "#1B6BB5",
    lang: "tr",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
