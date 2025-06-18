import { StaticImageData } from "next/image";
import { ImageRegistry } from "./images-registry";

interface Products {
  id: number;
  name: string;
  price: string;
  originalPrice: string;
  image: StaticImageData;
  rating: number;
}

interface Product {
  id: number;
  sale: string;
  discount: string;
  image: StaticImageData;
}

export const SingleFreshPics: Product = {
  id: 1,
  sale: "SUMMER SALE",
  discount: "75% Off",
  image: ImageRegistry.VegetableBanner,
};

export const FreshPicsData: Products[] = [
  {
    id: 1,
    name: "Potatos",
    price: "$199.00",
    originalPrice: "$400.00",
    image: ImageRegistry.Patato,
    rating: 4.5,
  },
  {
    id: 2,
    name: "Green Apple",
    price: "$199.00",
    originalPrice: "$400.00",
    image: ImageRegistry.GreenApple,
    rating: 4.2,
  },
  {
    id: 3,
    name: "DJI Drone",
    price: "$199.00",
    originalPrice: "$400.00",
    image: ImageRegistry.Brinjal,
    rating: 5,
  },
  {
    id: 4,
    name: "Indian Malta",
    price: "$199.00",
    originalPrice: "$400.00",
    image: ImageRegistry.Malta,
    rating: 4.0,
  },
  {
    id: 5,
    name: "Red Capsicum",
    price: "$199.00",
    originalPrice: "$400.00",
    image: ImageRegistry.LeadyFinger,
    rating: 4.7,
  },
  {
    id: 6,
    name: "Corn",
    price: "$199.00",
    originalPrice: "$400.00",
    image: ImageRegistry.Corn,
    rating: 4.1,
  },
  {
    id: 7,
    name: "Green Lettuce",
    price: "$199.00",
    originalPrice: "$400.00",
    image: ImageRegistry.Cabage,
    rating: 4.3,
  },
  {
    id: 8,
    name: "Cauliflower",
    price: "$199.00",
    originalPrice: "$400.00",
    image: ImageRegistry.CauliFlower,
    rating: 4.4,
  },
  {
    id: 9,
    name: "Tomato's",
    price: "$199.00",
    originalPrice: "$400.00",
    image: ImageRegistry.Tomato,
    rating: 4.6,
  },
];
