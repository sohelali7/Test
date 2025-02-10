import { ImageRegistry } from "@/constants";
import { StaticImageData } from "next/image";

export interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: StaticImageData;
}

export const initialProducts: Product[] = [
  {
    id: 1,
    name: "Green Capsicum",
    price: 14,
    quantity: 5,
    image: ImageRegistry.GreenChilli,
  },
  {
    id: 2,
    name: "Red Capsicum",
    price: 14,
    quantity: 1,
    image: ImageRegistry.RedChilli,
  },
];
