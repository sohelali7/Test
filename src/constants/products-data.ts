import { StaticImageData } from "next/image";
import { ImageRegistry } from "./images-registry";

interface ProductInterface {
  id: number;
  name: string;
  category: string;
  price: string;
  originalPrice: string;
  image: StaticImageData
  rating: number;
  inStock: boolean;
}

export const ProductsData:ProductInterface[] = [
  {
    id: 1,
    name: "Potatoes",
    category: "Vegetables",
    price: "$199.00",
    originalPrice: "$400.00",
    image: ImageRegistry.Patato, // Replace with actual image paths
    rating: 4.5,
    inStock: true,
  },
  {
    id: 2,
    name: "Basil Leaves",
    category: "Vegetables",
    price: "$199.00",
    originalPrice: "$400.00",
    image: ImageRegistry.Cabage,
    rating: 4.8,
    inStock: true,
  },
  {
    id: 3,
    name: "Corn",
    category: "Vegetables",
    price: "$199.00",
    originalPrice: "$400.00",
    image: ImageRegistry.Corn,
    rating: 4.2,
    inStock: false,
  },
  {
    id: 4,
    name: "Brinjel",
    category: "Vegetables",
    price: "$199.00",
    originalPrice: "$400.00",
    image: ImageRegistry.Brinjal,
    rating: 4.0,
    inStock: true,
  },
  {
    id: 5,
    name: "Cauliflower",
    category: "Vegetables",
    price: "$199.00",
    originalPrice: "$400.00",
    image: ImageRegistry.CauliFlower,
    rating: 4.7,
    inStock: true,
  },
  {
    id: 6,
    name: "Green Apples",
    category: "Fresh Fruit",
    price: "$199.00",
    originalPrice: "$400.00",
    image: ImageRegistry.GreenApple,
    rating: 4.3,
    inStock: true,
  },
  {
    id: 7,
    name: "Green Capsicum",
    category: "Vegetables",
    price: "$199.00",
    originalPrice: "$400.00",
    image: ImageRegistry.Capsicum,
    rating: 4.3,
    inStock: true,
  },
  {
    id: 8, // Corrected ID value
    name: "Green Chilli",
    category: "Vegetables",
    price: "$199.00",
    originalPrice: "$400.00",
    image: ImageRegistry.GreenChilli,
    rating: 4.3,
    inStock: true,
  },
  {
    id: 9,
    name: "Sponge Gourd",
    category: "Vegetables",
    price: "$199.00",
    originalPrice: "$400.00",
    image: ImageRegistry.SpongeGourd,
    rating: 4.3,
    inStock: true,
  },
  {
    id: 10,
    name: "CauliFlower",
    category: "Vegetables",
    price: "$199.00",
    originalPrice: "$400.00",
    image: ImageRegistry.CauliFlower,
    rating: 4.3,
    inStock: true,
  },
  {
    id: 11,
    name: "LeadyFinger",
    category: "Vegetables",
    price: "$199.00",
    originalPrice: "$400.00",
    image: ImageRegistry.LeadyFinger,
    rating: 4.3,
    inStock: true,
  },
  {
    id: 12,
    name: "Red Capsicum",
    category: "Vegetables",
    price: "$199.00",
    originalPrice: "$400.00",
    image: ImageRegistry.RedCapsicum,
    rating: 4.3,
    inStock: true,
  },
  {
    id: 13,
    name: "Red Chilli",
    category: "Vegetables",
    price: "$199.00",
    originalPrice: "$400.00",
    image: ImageRegistry.RedChilli,
    rating: 4.3,
    inStock: true,
  },
  {
    id: 14,
    name: "Tomato",
    category: "Vegetables",
    price: "$199.00",
    originalPrice: "$400.00",
    image: ImageRegistry.Tomato,
    rating: 4.3,
    inStock: true,
  },
  {
    id: 15,
    name: "Mango",
    category: "Fresh Fruit",
    price: "$199.00",
    originalPrice: "$400.00",
    image: ImageRegistry.Mango,
    rating: 4.3,
    inStock: true,
  },
];

