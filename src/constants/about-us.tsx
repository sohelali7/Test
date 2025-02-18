import { ReactNode } from "react";
import { ImageRegistry } from "./images-registry";
import {
  TruckIcon,
  LeafIcon,
  HeadPhoneIcon,
  StarIcon,
  BoxIcon,
  BagIcon,
} from "@/features";
import { StaticImageData } from "next/image";

export interface Supports {
  id: number;
  title: string;
  description: string;
  icon: ReactNode; // Ensure consistent ReactNode type for icons
}

export const FeaturesData: Supports[] = [
  {
    id: 1,
    // icon: "🌿",
    title: "100% Organic Food",
    description: "100% healthy & fresh food",
    icon: <LeafIcon customSize="w-[3rem] h-[3rem] 2xl:w-[4vw] 2xl:h-[3.5vw]"   />,
  },
  {
    id: 2,
    title: "Great Support 24/7",
    description: "Instant access to Contact",
    icon: <HeadPhoneIcon customSize="w-[3rem] h-[3rem] 2xl:w-[4vw] 2xl:h-[3.5vw]" />,
  },
  {
    id: 3,
    title: "Customer Feedback",
    description: "Our happy customer",
    icon: <StarIcon customSize="w-[3rem] h-[3rem] 2xl:w-[4vw] 2xl:h-[3.5vw]"/>,
  },
  {
    id: 4,
    icon: <BagIcon customSize="w-[3rem] h-[3rem] 2xl:w-[4vw] 2xl:h-[3.5vw]" />,
    title: "100% Sucure Payment",
    description: "We ensure your money is save",
  },
  {
    id: 5,
    title: "Free Shipping",
    description: "Free shipping with best delivery",
    icon: <TruckIcon customSize="w-[3rem] h-[3rem] 2xl:w-[4vw] 2xl:h-[3.5vw]" />,
  },
  {
    id: 6,
    icon: <BoxIcon customSize="w-[3rem] h-[3rem] 2xl:w-[4vw] 2xl:h-[3.5vw]" />,
    title: "100% Organic Food",
    description: "100% healthy & Fresh food.",
  },
];

export const ChooseUsData = [
  {
    description: "A wide range of products across diverse categories.",
  },
  {
    description: "User-friendly platform for seamless navigation.",
  },
  {
    description: "Secure payment methods and buyer protection.",
  },
  {
    description: "Leveraging technology to simplify commerce.",
  },
  {
    description: "Empowering businesses of all sizes to succeed.",
  },
];

export interface ITestimonialCardProps {
  name: string;
  image: StaticImageData;
  rating: number;
  review: string;
}
export const testimonialsData = [
  {
    name: "Darnell",
    image: ImageRegistry.Testimonialprofile1,
    rating: 5,
    review:
      "Pellentesque elit ullamcorper dignissim cras tincidunt lobortis feugiat vivamus at. Viverra justo nec ultrices dui sapien eget mi.",
  },
  {
    name: "Jacob",
    image: ImageRegistry.Testimonialprofile2,
    rating: 4.5,
    review:
      "Pellentesque elit ullamcorper dignissim cras tincidunt lobortis feugiat vivamus at. Viverra justo nec ultrices dui sapien eget mi.",
  },
  {
    name: "Gergia",
    image: ImageRegistry.Testimonialprofile1,
    rating: 2,
    review:
      "Pellentesque elit ullamcorper dignissim cras tincidunt lobortis feugiat vivamus at. Viverra justo nec ultrices dui sapien eget mi.",
  },
  {
    name: "Herry",
    image: ImageRegistry.Testimonialprofile2,
    rating: 4,
    review:
      "Pellentesque elit ullamcorper dignissim cras tincidunt lobortis feugiat vivamus at. Viverra justo nec ultrices dui sapien eget mi.",
  },
  {
    name: "jhon",
    image: ImageRegistry.Testimonialprofile1,
    rating: 3,
    review:
      "Pellentesque elit ullamcorper dignissim cras tincidunt lobortis feugiat vivamus at. Viverra justo nec ultrices dui sapien eget mi.",
  },
  {
    name: "Gill",
    image: ImageRegistry.Testimonialprofile2,
    rating: 1,
    review:
      "Pellentesque elit ullamcorper dignissim cras tincidunt lobortis feugiat vivamus at. Viverra justo nec ultrices dui sapien eget mi.",
  },
];

// Define the interface for a brand logo

export interface BrandLogo {
  id: number;
  name: string;
  image: StaticImageData; // Supports both JSX components and image paths
}

export const brandLogos: BrandLogo[] = [
  { id: 1, name: "StepIcon", image: ImageRegistry.Steps },
  { id: 2, name: "Mango", image: ImageRegistry.Mango },
  { id: 3, name: "Food-Network", image: ImageRegistry.Foodnetwork },
  { id: 4, name: "Food-CoUk", image: ImageRegistry.FoodCoUk },
  { id: 5, name: "Book-off", image: ImageRegistry.Bookoff },
  { id: 7, name: "G-Series", image: ImageRegistry.Gseries },
];
