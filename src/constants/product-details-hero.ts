import {
  FacebookIcon,
  InstagramIcon,
  // PinterestIcon,
  TwitterIcon,
} from "@/features/icons";
import { ImageRegistry } from "./images-registry";

export const Icons = [
  {
    name: "facebook",
    component: FacebookIcon,
    props: { fill: "black", width: 20, height: 20 },
  },
  {
    name: "twitter",
    component: TwitterIcon,
    props: { fill: "black", width: 20, height: 20 },
  },
  // { name: "pinterest", component: PinterestIcon, props: { fill: "black", width: 20, height: 20 } },
  {
    name: "instagram",
    component: InstagramIcon,
    props: { fill: "black", width: 20, height: 20 },
  },
];

export const productImageData = {
  id: 2,
  name: "Chinese Cabbage",
  price: 17.28,
  oldPrice: 48.0,
  discount: 64,
  stockStatus: "In Stock",
  sku: "2,51,594",
  rating: 5,
  review: 4,
  brand: { logo: ImageRegistry.farmary },
  images: [
    ImageRegistry.cabbage,
    ImageRegistry.cabbage1,
    ImageRegistry.cabbage2,
    ImageRegistry.cabbage3,
  ],
  description:
    "Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Nulla nibh diam, blandit vel consequat nec, ultrices et ipsum. Nulla varius magna a consequat pulvinar.",
  categories: ["Vegetables"],
  tags: ["Vegetables", "Healthy", "Chinese", "Cabbage", "Green Cabbage"],
};
