import { StaticImageData } from "next/image";
import { ImageRegistry } from "./images-registry";

interface Product {
    id: number;
    name: string;
    category: string;
    image: StaticImageData;
  }


  
  
  export const ElectronicProducts: Product[] = [
    {
      id: 1,
      name: 'Headband',
      category: 'Collection',
      image: ImageRegistry.Headphone, 
    },
    {
      id: 2,
      name: 'Earbuds',
      category: 'Collection',
      image: ImageRegistry.Earbuds , 
    },
    {
      id: 3,
      name: 'Laptops',
      category: 'Collection',
      image: ImageRegistry.Laptop,  
    },
  ];