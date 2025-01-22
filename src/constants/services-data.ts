import { StaticImageData } from "next/image";
import { ImageRegistry } from "./images-registry";
interface servicesItem {
    id: number;
    name: string;
    image: StaticImageData;
}


export const services:servicesItem[] = [
    { id: 1, name: 'Property Maintenance', image: ImageRegistry.PropertyMaintenance },
    { id: 2, name: 'Cleaning Services', image: ImageRegistry.CleaningServices },
    { id: 3, name: 'Pest Control Services', image: ImageRegistry.PastControlServices },
    { id: 4, name: 'Car for Rental', image: ImageRegistry.CarOfRental},
    { id: 5, name: 'Movers', image: ImageRegistry.Movers },
    { id: 6, name: 'Home Health Care', image: ImageRegistry.HomeHealthCare},
  ];