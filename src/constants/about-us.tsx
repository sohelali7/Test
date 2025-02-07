import { ReactNode } from "react";
import { ImageRegistry } from "./images-registry";
import {
  TruckIcon,
  LeafIcon,
  HeadPhoneIcon,
  StarIcon,
  BoxIcon,
  BagIcon,
  StepIcon,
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
    icon: <LeafIcon />,
  },
  {
    id: 2,
    title: "Great Support 24/7",
    description: "Instant access to Contact",
    icon: <HeadPhoneIcon />,
  },
  {
    id: 3,
    title: "Customer Feedback",
    description: "Our happy customer",
    icon: <StarIcon />,
  },
  {
    id: 4,
    icon: <BagIcon />,
    title: "100% Sucure Payment",
    description: "We ensure your money is save",
  },
  {
    id: 5,
    title: "Free Shipping",
    description: "Free shipping with best delivery",
    icon: <TruckIcon />,
  },
  {
    id: 6,
    icon: <BoxIcon />,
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
    image: ImageRegistry.profile1,
    rating: 5,
    review:
      "Pellentesque elit ullamcorper dignissim cras tincidunt lobortis feugiat vivamus at. Viverra justo nec ultrices dui sapien eget mi.",
  },
  {
    name: "Jacob",
    image: ImageRegistry.profile2,
    rating: 4.5,
    review:
      "Pellentesque elit ullamcorper dignissim cras tincidunt lobortis feugiat vivamus at. Viverra justo nec ultrices dui sapien eget mi.",
  },
  {
    name: "Gergia",
    image: ImageRegistry.profile1,
    rating: 2,
    review:
      "Pellentesque elit ullamcorper dignissim cras tincidunt lobortis feugiat vivamus at. Viverra justo nec ultrices dui sapien eget mi.",
  },
  {
    name: "Herry",
    image: ImageRegistry.profile2,
    rating: 4,
    review:
      "Pellentesque elit ullamcorper dignissim cras tincidunt lobortis feugiat vivamus at. Viverra justo nec ultrices dui sapien eget mi.",
  },
  {
    name: "jhon",
    image: ImageRegistry.profile1,
    rating: 3,
    review:
      "Pellentesque elit ullamcorper dignissim cras tincidunt lobortis feugiat vivamus at. Viverra justo nec ultrices dui sapien eget mi.",
  },
  {
    name: "Gill",
    image: ImageRegistry.profile2,
    rating: 1,
    review:
      "Pellentesque elit ullamcorper dignissim cras tincidunt lobortis feugiat vivamus at. Viverra justo nec ultrices dui sapien eget mi.",
  },
];

// Define the interface for a brand logo

export interface BrandLogo {
  id: number;
  name: string;
  icon: ReactNode; // Supports both JSX components and image paths
}

export const brandLogos: BrandLogo[] = [
  { id: 1, name: "StepIcon", icon: <StepIcon /> },
  { id: 2, name: "Mango", icon: <StepIcon /> },
  { id: 3, name: "Food", icon: <StepIcon /> },
  { id: 4, name: "Book Off", icon: <StepIcon /> },
  { id: 5, name: "G-Series", icon: <StepIcon /> },
  { id: 6, name: "G-Series", icon: <StepIcon /> },
  { id: 7, name: "G-Series", icon: <StepIcon /> },
];
