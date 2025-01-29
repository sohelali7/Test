import {
  Clothing,
  Electronics,
  FreshPicks,
  HeroSection,
  Instagram,
  LimitedEdition,
  NewArrivals,
  OfferCategories,
} from "@/features";
import { Services } from "@/features/home/services/Services";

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
    </main>
  );
}
