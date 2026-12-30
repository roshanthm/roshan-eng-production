"use client";

import { useState } from "react";
import Hero from "@/components/Hero";
import TrustAndServices from "@/components/TrustAndServices";
import FeaturedWork from "@/components/FeaturedWork";
import QualityHeritage from "@/components/QualityHeritage";
import PropertiesModal from "@/components/PropertiesModal";
import ContactModal from "@/components/ContactModal";
import type { PropertyType } from "@/data/properties";

export default function HomePage() {
  const [propertiesOpen, setPropertiesOpen] = useState(false);
  const [propertyFilter, setPropertyFilter] = useState<"All" | PropertyType>(
    "All"
  );
  const [contactOpen, setContactOpen] = useState(false);

  const handleOpenProperties = (filter: "All" | PropertyType) => {
    setPropertyFilter(filter);
    setPropertiesOpen(true);
  };

  return (
    <main>
      <Hero
        onOpenProperties={handleOpenProperties}
        onOpenContact={() => setContactOpen(true)}
      />

      <TrustAndServices />

      <FeaturedWork />

      <QualityHeritage />

      <PropertiesModal
        isOpen={propertiesOpen}
        filter={propertyFilter}
        onFilterChange={setPropertyFilter}
        onClose={() => setPropertiesOpen(false)}
      />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </main>
  );
}
