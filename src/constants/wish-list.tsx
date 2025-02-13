import { ImageRegistry } from "@/constants";
import {
  FacebookIcon,
  InstagramIcon,
  PinterestIcon,
  TwitterIcon,
} from "@/features";
import { StaticImageData } from "next/image";

export interface WishListItem {
  id: number;
  name: string;
  price: number;
  stock: "in stock" | "out of stock";
  image: string | StaticImageData;
}

export const initialWishList: WishListItem[] = [
  {
    id: 1,
    name: "Green Capsicum",
    price: 14,
    stock: "in stock",
    image: ImageRegistry.GreenChilli,
  },
  {
    id: 2,
    name: "Red Capsicum",
    price: 14,
    stock: "out of stock",
    image: ImageRegistry.RedChilli,
  },
  {
    id: 3,
    name: "Yellow Capsicum",
    price: 12,
    stock: "in stock",
    image: ImageRegistry.GreenChilli,
  },
];

export const Icons = [
  { id: 1, component: FacebookIcon, props: { width: 20, height: 20 } },
  {
    id: 2,
    component: TwitterIcon,
    props: { fill: "black", width: 20, height: 20 },
  },
  {
    id: 3,
    component: PinterestIcon,
    props: { fill: "black", width: 20, height: 20 },
  },
  {
    id: 4,
    component: InstagramIcon,
    props: { fill: "black", width: 20, height: 20 },
  },
];
