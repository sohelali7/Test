import { ReactNode } from "react";

export interface Supports {
  id: number;
  title: string;
  description: string;
  icon: ReactNode; // Ensure consistent ReactNode type for icons
}

export const FeaturesData: Supports[] = [
  {
    id: 1,
    icon: "🌿",
    title: "100% Organic Food",
    description: "100% healthy & fresh food",
  },
  {
    id: 2,
    icon: "💬",
    title: "Customer Feedback",
    description: "Top happy customer",
  },
  {
    id: 3,
    icon: "🚚",
    title: "Free Shipping",
    description: "Free shipping with best delivery",
  },
  {
    id: 4,
    icon: "💙",
    title: "Great Support 24/7",
    description: "Best services to contact",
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
