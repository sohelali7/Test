import { StaticImageData } from "next/image";
import { ImageRegistry } from "./images-registry";

interface Product {
    id: number;
    name: string;
    price: string;
    originalPrice: string;
    image: StaticImageData;
    rating: number;
  }


  export const FreshPicsData: Product[] = [
    { id: 1, name: "Potatos", price: "$199.00", originalPrice: "$400.00", image: ImageRegistry.Patato, rating: 4.5 },
    { id: 2, name: "Green Apple", price: "$199.00", originalPrice: "$400.00", image: ImageRegistry.Brinjal, rating: 4.2 },
    { id: 3, name: "DJI Drone", price: "$199.00", originalPrice: "$400.00", image:  ImageRegistry.Brinjal, rating: 5 },
    { id: 4, name: "Indian Malta", price: "$199.00", originalPrice: "$400.00", image:  ImageRegistry.Patato, rating: 4.0 },
    { id: 5, name: "Red Capsicum", price: "$199.00", originalPrice: "$400.00", image:  ImageRegistry.Brinjal, rating: 4.7 },
    { id: 6, name: "Corn", price: "$199.00", originalPrice: "$400.00", image:  ImageRegistry.Brinjal, rating: 4.1 },
    { id: 7, name: "Green Lettuce", price: "$199.00", originalPrice: "$400.00", image:  ImageRegistry.Brinjal, rating: 4.3 },
    { id: 8, name: "Cauliflower", price: "$199.00", originalPrice: "$400.00", image:  ImageRegistry.Brinjal, rating: 4.4 },
    { id: 9, name: "Tomato's", price: "$199.00", originalPrice: "$400.00", image:  ImageRegistry.Brinjal, rating: 4.6 },
  ];
  