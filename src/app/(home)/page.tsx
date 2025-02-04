import { Clothing, Electronics, FreshPicks, HeroSection, Instagram, LimitedEdition, NewArrivals, OfferCategories, SupportDesk } from "@/features";
import { Services } from "@/features/home/services-component/Services";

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
