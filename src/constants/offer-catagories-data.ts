import { StaticImageData } from "next/image";
import { ImageRegistry } from "./images-registry";

interface OfferCategories {
  id: number;
  image: StaticImageData;
  title: string;
  bgColor: string;
  className:string;

}

export const OfferCategoriesData: OfferCategories[] = [
  {
    id: 1,
    image: ImageRegistry.HotDeals,
    title: "Hot Deals",
    bgColor: "lightPink",
    className:"5"
  },
  {
    id: 2,
    image: ImageRegistry.NewArrivals,
    title: "New Arrivals",
    bgColor: "lightBlue",
    className:"5"
  },
  {
    id: 3,
    image: ImageRegistry.DailyDeals,
    title: "Daily Deals",
    bgColor: "paleAqua",
    className:"5"
  },
  {
    id: 4,
    image: ImageRegistry.GiftCard,
    title: "Gift Card",
    bgColor: "pink",
    className:"5"
  },
  {
    id: 5,
    image: ImageRegistry.ChairSofa,
    title: "25% Off",
    bgColor: "pink",
    className:"2"
  },
  {
    id: 6,
    image: ImageRegistry.VegetablesTrolley,
    title: "10% Off",
    bgColor: "pink",
    className:"2"
  },
  {
    id: 7,
    image: ImageRegistry.Mobile,
    title: "10% Off",
    bgColor: "cream",
    className:"2"
  },
];
