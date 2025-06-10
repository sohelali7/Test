import { StaticImageData } from "next/image";
import { ImageRegistry } from "./images-registry";

interface Product {
  id: number;
  name: string;
  originalPrice: string;
  price: string;
  image: StaticImageData;
  rating: number;
  discount:string
}

export const NewArrivalsData: Product[] = [
  {
    id: 5,
    name: "DJI Drone",
    price: "$199.00",
    originalPrice: "$400.00",
    image: ImageRegistry.Drone,
    rating: 5,
    discount: "-50%",
  },
  {
    id: 1,
    name: "Amazon Speaker",
    price: "$199.00",
    originalPrice: "$400.00",
    image: ImageRegistry.Speaker,
    rating: 4.5,
    discount: "-50%",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: "$24.00",
    originalPrice: "$400.00",
    image: ImageRegistry.Watch,
    rating: 4.2,
    discount: "-60%",
  },
  {
    id: 3,
    name: "Mixer grinder",
    price: "$199.00",
    originalPrice: "$400.00",
    image: ImageRegistry.Mixer,
    rating: 5,
    discount: "-40%",
  },
  {
    id: 4,
    name: "Single Seater Sofa",
    price: "$199.00",
    originalPrice: "$400.00",
    image: ImageRegistry.Sofa,
    rating: 5,
    discount: "-45%",
  },
];
