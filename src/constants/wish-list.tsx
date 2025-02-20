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
  {
    id: 1,
    icon: <FacebookIcon customSize="2xl:w-[2vw] 2xl:h-[2vw]" />,
  },
  {
    id: 2,
    icon: <TwitterIcon customSize="2xl:w-[2vw] 2xl:h-[2vw]" />,
  },
  {
    id: 3,
    icon: <PinterestIcon customSize="2xl:w-[2vw] 2xl:h-[2vw]" />,
  },
  {
    id: 4,
    icon: <InstagramIcon customSize="2xl:w-[2vw] 2xl:h-[2vw]" />,
  },
];
