"use client";

import {
  BenefitSection,
  ContactFooter,
  FeaturesAndTools,
  HowItWorks,
  Pricing,
  Sellers,
  SellersFaq,
  SellersTestimonial,
} from "@/features";

export default function ProductPage() {
  return (
    <main>
      <Sellers />
      <BenefitSection />
      <HowItWorks />
      <FeaturesAndTools />
      <SellersTestimonial />
      <Pricing />
      <SellersFaq />
      <ContactFooter />
    </main>
  );
}
