import { Clothing, Electronics, FreshPics, HeroSection, Instagram, LimitedEdition, NewArrivals, OfferCategories, SupportDesk } from "@/features";
import { Services } from "@/features/home/Services/Services";

export default function HomePage() {
  return <main>
    <OfferCategories/>
    <HeroSection/>
    <Services/>
    <FreshPics/>
    <NewArrivals/>
    <Electronics/>
    <Clothing/>
    <LimitedEdition/>
    <Instagram/>
    <SupportDesk/>
  </main>;
}
