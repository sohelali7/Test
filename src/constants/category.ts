// import { StaticImageData } from "next/image";
// import { ImageRegistry } from "./images-registry";

"use client"
import { AutomotiveServicesIcon, CarRental, CleaningServiceIcon, HealthService, HomeBeauty, LaundryService, MoversIcon, PetsGroomingService, PropertyIcon } from "@/features";
import { PestControlAndDisinfectionService } from "@/features/icons/PestControlAndDisinfectionService";

interface categoryItem {
  id: number;
  name: string;
  icon: React.ElementType;
  href: string;
}

export const category: categoryItem[] = [
  {
    id: 1,
    name: "Property Maintenance",
    icon: PropertyIcon,
    href: "#",
  },
  {
    id: 2,
    name: "Cleaning Services",
    icon: CleaningServiceIcon,
    href: "#",
  },
  {
    id: 3,
    name: "Pest Control Services",
    icon: PestControlAndDisinfectionService,
    href: "#",
  },
  {
    id: 4,
    name: "Home Laundry Service",
    icon: LaundryService,
    href: "#",
  },
  { id: 5, name: "Movers", icon: MoversIcon, href: "#" },

  { id: 6, name: "Health Service", icon: HealthService, href: "#" },

  {
    id: 7,
    name: "Home Beauty Service",
    icon: HomeBeauty,
    href: "#",
  },

  {
    id: 8,
    name: "Home Health Care",
    icon: CarRental,
    href: "#",
  },

  {
    id: 9,
    name: "Home Pets Grooming Service",
    icon: PetsGroomingService,
    href: "#",
  },

  {
    id: 10,
    name: "Automotive Service",
    icon: AutomotiveServicesIcon,
    href: "#",
  },
];
