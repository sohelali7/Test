import {
  FreshPicks,
  HeroSection,
  LimitedEdition,
  NewArrivals,
  OfferCategories,
} from "@/features";
import { Clothing } from "@/features/home/clothing-component";
import { Electronics } from "@/features/home/Electronics-component";
import { Instagram } from "@/features/home/instagram-component";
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
    </main>
  );
}
