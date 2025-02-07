import { StaticImageData } from "next/image";
import { ImageRegistry } from "./images-registry";


// Interface defining the structure of a Product object

interface Product {
  id: number;
  name: string;
  image: StaticImageData;
  price: number;
  oldprice: number;
  rating:number;
 
}

// Sample products array with predefined images
export const products: Product[] = [
  {
    id: 1,
    name: "DJI Drone",
    image: ImageRegistry.brinjal,
    price: 199.0,
    oldprice: 400.0,
    rating: 5,
  },
  {
    id: 2,
    name: "DJI Drone",
    image: ImageRegistry.CauliFlower,
    price: 199.0,
    oldprice: 400.0,
    rating: 5,
  },
  {
    id: 3,
    name: "DJI Drone",
    image: ImageRegistry.apple,
    price: 199.0,
    oldprice: 400.0,
    rating: 5,
  },
  {
    id: 4,
    name: "DJI Drone",
    image: ImageRegistry.tomato,
    price: 199.0,
    oldprice: 400.0,
    rating: 5,
  },
];
