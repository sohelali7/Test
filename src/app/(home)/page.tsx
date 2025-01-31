import {
  Clothing,
  Services,
  Electronics,
  FreshPicks,
  HeroSection,
  Instagram,
  LimitedEdition,
  NewArrivals,
  OfferCategories,
  SupportDesk,
} from "@/features";

export default function HomePage() {
  return (
    <main>
      <OfferCategories />
      <HeroSection />
      <Services />
      <FreshPicks />
      <NewArrivals />
      <Electronics />
      <Clothing />
      <LimitedEdition />
      <Instagram />
      <SupportDesk />
    </main>
  );
}
