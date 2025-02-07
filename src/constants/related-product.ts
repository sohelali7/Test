import { StaticImageData } from "next/image";
import { ImageRegistry } from "./images-registry";



// Interface defining the structure of a Product object

interface Product {
  id: number;
  name: string;
  image: StaticImageData;
}

// Sample products array with predefined images
export const products: Product[] = [
  { id: 1, name: "DJI Drone", image: ImageRegistry.brinjal },
  { id: 2, name: "DJI Drone", image: ImageRegistry.CauliFlower },
  { id: 3, name: "DJI Drone", image: ImageRegistry.apple },
  { id: 4, name: "DJI Drone", image: ImageRegistry.tomato },
];