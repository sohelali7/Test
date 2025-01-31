import { CallIcon } from "@/features/icons/CallIcon";
import { CarIcon } from "@/features/icons/CarIcon";
import { LockIcon } from "@/features/icons/LockIcon";
import { MoneyIcon } from "@/features/icons/MoneyIcon";
import { ReactNode } from "react";

interface Supports {
  title: string;
  subTitle: string;
  icon: ReactNode;
  alt: string;
}

export const SupportLinks: Supports[] = [
  {
    title: "Free Shipping",
    subTitle: "Order above $200",
   icon: <CarIcon />,
    alt: "CarIcon",
  },
  {
    title: "Money-back",
    subTitle: "30 days guarantee",
    icon: <MoneyIcon />,
    alt: "MoneyIcon",
  },
  {
    title: "Secure Payments",
    subTitle: "Secured by Stripe",
    icon: <LockIcon />,
    alt: "LockIcon",
  },
  {
    title: "24/7 Support",
    subTitle: "Phone and Email support",
    icon: <CallIcon />,
    alt: "CallIcon",
  },
];
