import { StaticImageData } from "next/image";
import { ImageRegistry } from "./images-registry";

interface Products {
  id: number;
  name: string;
  originalPrice: string;
  price: string;
  image: StaticImageData;
  rating: number;
}

interface Product {
  id: number;
  name: string;
  season: string;
  discount: string;
  image: StaticImageData;
}

export const SingleElectronic: Product = {
  id: 1,
  name: "MAN & WOMEN",
  season: "WINTER WEAR",
  discount: "75% Off",
  image: ImageRegistry.ClothingBanner,
};

export const ClothingItems: Products[] = [
  {
    id: 1,
    name: "Women T-Shirt",
    price: "$199.00",
    originalPrice: "$400.00",
    image: ImageRegistry.BlueTshirt,
    rating: 4.5,
  },
  {
    id: 2,
    name: "Women Pink T-Shirt",
    price: "$199.00",
    originalPrice: "",
    image: ImageRegistry.PinkTshirt,
    rating: 4.5,
  },
  {
    id: 3,
    name: "Man White Shirt",
    price: "$199.00",
    originalPrice: "",
    image: ImageRegistry.WhiteShirt,
    rating: 4.5,
  },
  {
    id: 4,
    name: "Man Blue T-Shirt",
    price: "$199.00",
    originalPrice: "",
    image: ImageRegistry.MenBlueTshirt,
    rating: 4.5,
  },
];
