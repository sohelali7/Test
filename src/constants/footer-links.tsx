import { ImageRegistry } from "@/constants";
import {
  FacebookIcon,
  InstagramIcon,
  // PinterestIcon,
  TwitterIcon,
} from "@/features";
import { StaticImageData } from "next/image";
// import { ReactNode } from "react";

interface LinkItem {
  name: string;
  href: string;
}

interface SocialMediaItem {
  name: string;
  icon: JSX.Element;
  href: string;
}

interface PaymentIcon {
  src: StaticImageData;
  alt: string;
}

export const quickLinks: LinkItem[] = [
  { name: "Home", href: "/" },
  // { name: "Shop", href: "#" },
  { name: "Product", href: "/product" },
  // { name: "Articles", href: "#" },
  { name: "Contact Us", href: "/contact" },
];

export const infoLinks: LinkItem[] = [
  { name: "About", href: "/about-us" },
  { name: "Shipping Policy", href: "/shipping-policy" },
  { name: "Return & Refund", href: "/return-refund-policy" },
  { name: "Support", href: "/faqs" },
  { name: "FAQs", href: "/faqs" },
];

export const socialMedia: SocialMediaItem[] = [
  { name: "facebook", icon: <FacebookIcon />, href: "#" },
  { name: "twitter", icon: <TwitterIcon />, href: "#" },
  { name: "instagram", icon: <InstagramIcon />, href: "#" },
  // { name: "pinterest", icon: <PinterestIcon />, href: "#" },
];

export const paymentIcons: PaymentIcon[] = [
  { src: ImageRegistry.VisaPaymentMethod, alt: "Visa" },
  {
    src: ImageRegistry.AmericanExpressPaymentMethod,
    alt: "American Express Pay",
  },
  { src: ImageRegistry.MasterCardPaymentMethod, alt: "Mastercard" },
  { src: ImageRegistry.PaypalPaymentMethod, alt: "PayPal" },
  { src: ImageRegistry.StripePaymentMethod, alt: "Stripe" },
  { src: ImageRegistry.PayPaymentMethod, alt: "Apple Pay" },
];
