import { CallIcon } from "@/features/icons/CallIcon";
import { CarIcon } from "@/features/icons/CarIcon";
import { LockIcon } from "@/features/icons/LockIcon";
import { MoneyIcon } from "@/features/icons/MoneyIcon";
import { ReactNode } from "react";

interface Supports {
  title: string;
  // subTitle: string;
  icon: ReactNode;
  alt: string;
  customSize?:string
}

export const SupportLinks: Supports[] = [
  {
    title: "Free Shipping",
    // subTitle: "Order above AED200",
    // subTitle: "Order above $200",
   icon: <CarIcon customSize="w-[2rem] 2xl:w-[2vw]"/>,
    alt: "CarIcon",
  },
  {
    title: "Money-back",
    // subTitle: "30 days guarantee",
    icon: <MoneyIcon customSize="w-[2rem] 2xl:w-[2vw]"/>,
    alt: "MoneyIcon",
  },
  {
    title: "Secure Payments",
    // subTitle: "Secured by Stripe",
    icon: <LockIcon customSize="w-[2rem] 2xl:w-[2vw]"/>,
    alt: "LockIcon",
  },
  {
    title: "24/7 Support",
    // subTitle: "Phone and Email support",
    icon: <CallIcon customSize="w-[2rem] 2xl:w-[2vw]"/>,
    alt: "CallIcon",
  },
];
