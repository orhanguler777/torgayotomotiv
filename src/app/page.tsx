import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TrustStrip } from "@/components/TrustStrip";
import { InteractiveBody } from "@/components/InteractiveBody";
import { ReviewsSection } from "@/components/ReviewsSection";
import { GuidesSection } from "@/components/GuidesSection";
import { LocationFooter } from "@/components/LocationFooter";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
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
