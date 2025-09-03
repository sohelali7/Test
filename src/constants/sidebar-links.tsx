import {
  AddressIcon,
  HeartIcon,
  OrderHistoryIcon,
  SavedCardIcon,
  UserIcon,
} from "@/features";
import { ReactNode } from "react";

export interface SidebarLink {
  path: string;
  name: string;
  blueIcon?: ReactNode;
  hoverIcon?: ReactNode;
}

export interface ISidebarLayoutProps {
  children: React.ReactNode;
  sidebarLinks: SidebarLink[];
  blueIcon?: ReactNode;
  hoverIcon?: ReactNode;
  onLinkClick?: (label: string) => void;
}

export const sidebarLinks = [
  {
    path: "/customer/account",
    name: "Account",
    blueIcon: <UserIcon stroke="skyBlue" customSize="w-4 h-4" />,
    hoverIcon: <UserIcon stroke="#000000" customSize="w-4 h-4" />,
  },
  {
    path: "/customer/order-history",
    name: "Order History",
    blueIcon: <OrderHistoryIcon fill="skyBlue" />,
    hoverIcon: <OrderHistoryIcon fill="#000000" />,
  },
  {
    path: "/customer/wishlist",
    name: "Wishlist",
    blueIcon: <HeartIcon fill="skyBlue" />,
    hoverIcon: <HeartIcon fill="#000000" />,
  },
  {
    path: "/customer/address",
    name: "Address",
    blueIcon: <AddressIcon stroke="skyBlue" />,
    hoverIcon: <AddressIcon stroke="#000000" />,
  },
  {
    path: "/customer/saved-card",
    name: "Saved Card",
    blueIcon: <SavedCardIcon fill="skyBlue" />,
    hoverIcon: <SavedCardIcon fill="#000000" />,
  },
  // {
  //   path: "/customer/logout",
  //   name: "Log-out",
  //   blueIcon: <UserIcon />,
  //   hoverIcon: <UserIcon />,
  // },
];
