import { StaticImageData } from "next/image";
import { ImageRegistry } from "./images-registry";


interface OfferCategories {
    id:number,
image:StaticImageData,
title:string
}

export const OfferCategoriesData:OfferCategories[] = [
  {
    id:1,
    image: ImageRegistry.hotdeals,
    title: "Hot Deals",
  },
  {
    id:2,
    image: ImageRegistry.giftcard,
    title: "New Arrivals",
  },
  {
    id:3,
    image: ImageRegistry.dailydeals,
    title: "Daily Deals",
  },
  {
    id:4,
    image: ImageRegistry.giftcard,
    title: "Gift Card",
  },
  {
    id:5,
    image: ImageRegistry.hotdeals,
    title: "25% Off",
  },
  {
    id:6,
    image: ImageRegistry.dailydeals,
    title: "10% Off",
  },
  {
    id:7,
    image: ImageRegistry.giftcard,
    title: "10% Off",
  },
];
