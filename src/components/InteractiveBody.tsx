"use client";

import React, { useState } from "react";
import { ServicesSection } from "./ServicesSection";
import { WhyUsSection } from "./WhyUsSection";
import { AppointmentSection } from "./AppointmentSection";

export function InteractiveBody() {
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | null>(
    null
  );

  const handleSelectService = (serviceId: string) => {
    setPreselectedServiceId(serviceId);
    const el = document.getElementById("randevu");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <ServicesSection onSelectService={handleSelectService} />
      <WhyUsSection />
      <AppointmentSection preselectedServiceId={preselectedServiceId} />
    </>
  );
}
