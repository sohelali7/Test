import { StaticImageData } from "next/image";
import { ImageRegistry } from "./images-registry";

interface servicesItem {
  id: number;
  name: string;
  image: StaticImageData;
  href: string;
}

export const services: servicesItem[] = [
  {
    id: 1,
    name: "Property Maintenance",
    image: ImageRegistry.PropertyMaintenance,
    href: "#",
  },
  {
    id: 2,
    name: "Cleaning Services",
    image: ImageRegistry.CleaningServices,
    href: "#",
  },
  {
    id: 3,
    name: "Pest Control Services",
    image: ImageRegistry.PastControlServices,
    href: "#",
  },
  {
    id: 4,
    name: "Car for Rental",
    image: ImageRegistry.CarOfRental,
    href: "#",
  },
  { id: 5, name: "Movers", image: ImageRegistry.Movers, href: "#" },
  {
    id: 6,
    name: "Home Health Care",
    image: ImageRegistry.HomeHealthCare,
    href: "#",
  },
];
