import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TrustStrip } from "@/components/TrustStrip";
import { InteractiveBody } from "@/components/InteractiveBody";
import { ReviewsSection } from "@/components/ReviewsSection";
import { GuidesSection } from "@/components/GuidesSection";
import { LocationFooter } from "@/components/LocationFooter";
import { JsonLd } from "@/components/JsonLd";
import { buildHomeJsonLd } from "@/lib/seo";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <JsonLd data={buildHomeJsonLd()} />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <TrustStrip />
        <InteractiveBody />
        <ReviewsSection />
        <GuidesSection />
      </main>
      <LocationFooter />
    </div>
  );
}
