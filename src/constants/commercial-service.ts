import { ImageRegistry } from "./images-registry";

export const service = [
  {
    id: 1,
    title: "Floor Care Services",
    description:
      "Stripping, waxing, buffing, and polishing various types of flooring to maintain appearance and longevity.",
    rating: 5,
    price: "$3.00 per square foot",
    image: ImageRegistry.floorcare,
  },
  {
    id: 2,
    title: "Window Cleaning",
    description:
      "Interior and exterior window washing, including high-rise windows with appropriate safety measures.",
    rating: 5,
    price: "$15 per Window",
    image: ImageRegistry.windowclean,
  },
  {
    id: 3,
    title: "Carpet and Upholstery Cleaning",
    description:
      "Deep cleaning and stain removal for carpets, rugs, and upholstered furniture using eco-friendly products.",
    rating: 5,
    price: "$0.75 per square foot",
    image: ImageRegistry.carpetclean,
  },
  {
    id: 4,
    title: "Disinfection and Sanitization Services",
    description:
      "Comprehensive disinfection of high-touch areas, HVAC vent cleaning, and use of hospital-grade sanitizers for a safe environment.",
    rating: 5,
    price: "$3.00 per square foot",
    image: ImageRegistry.disinfection,
  },
  {
    id: 5,
    title: "Parking Lot Cleaning",
    description:
      "Sweeping and power washing parking lots and garages to remove dirt, oil stains, and debris.",
    rating: 5,
    price: "$15 per Window",
    image: ImageRegistry.parking,
  },
  {
    id: 6,
    title: "Ceiling and Wall Cleaning",
    description:
      "Walls, including spot cleaning for stubborn marks and high-touch areas.",
    rating: 5,
    price: "$0.75 per square foot",
    image: ImageRegistry.ceilingclean,
  },
];
