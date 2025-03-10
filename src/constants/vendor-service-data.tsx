import { StaticImageData } from "next/image";
import { ImageRegistry } from "./images-registry";

  interface IServiceItem {
    id: string;
    name: string;
    image: StaticImageData;
    packages: string[];
    date: string;
    arrivalTime: string;
    serviceTime: string;
    subtotal: number;
  }

  
  //custom service details data
  export const vendorServiceData: IServiceItem[] = [
    {
      id: "svc-001",
      name: "Deep Cleaning",
      image: ImageRegistry.CleaningServices,
      packages: ["Deep Cleaning", "Sofa Cleaning"],
      date: "01/17/2025",
      arrivalTime: "09:30 PM",
      serviceTime: "2 Hrs",
      subtotal: 18.0,
    },
    {
      id: "svc-002",
      name: "Carpet Cleaning",
      image: ImageRegistry.CleaningServices,
      packages: ["Carpet Shampoo", "Stain Removal"],
      date: "01/20/2025",
      arrivalTime: "11:00 AM",
      serviceTime: "1.5 Hrs",
      subtotal: 25.0,
    },
  ];