"use client";

import {
  Clothing,
  Electronics,
  FreshPicks,
  HeroSection,
  Instagram,
  LimitedEdition,
  NewArrivals,
  // OfferCategories,
  Services
} from "@/features";

export default function HomePage() {
  return (
    <main>
      {/* <OfferCategories /> */}
      <HeroSection />
      <Services/>
      <FreshPicks />
      <NewArrivals />
      <Electronics />
      <Clothing />
      <LimitedEdition />
      <Instagram />
    </main>
  );
}
