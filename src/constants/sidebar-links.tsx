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
    blueIcon: <UserIcon stroke="skyBlue" />,
    hoverIcon: <UserIcon stroke="#808080" />,
  },
  {
    path: "/customer/order-history",
    name: "Order History",
    blueIcon: <OrderHistoryIcon fill="skyBlue" />,
    hoverIcon: <OrderHistoryIcon fill="#808080" />,
  },
  {
    path: "/customer/wishlist",
    name: "Wishlist",
    blueIcon: <HeartIcon fill="skyBlue" />,
    hoverIcon: <HeartIcon fill="#808080" />,
  },
  {
    path: "/customer/address",
    name: "Address",
    blueIcon: <AddressIcon stroke="skyBlue" />,
    hoverIcon: <AddressIcon stroke="#808080" />,
  },
  {
    path: "/customer/saved-card",
    name: "Saved Card",
    blueIcon: <SavedCardIcon fill="skyBlue" />,
    hoverIcon: <SavedCardIcon fill="#808080" />,
  },
  // {
  //   path: "/customer/logout",
  //   name: "Log-out",
  //   blueIcon: <UserIcon />,
  //   hoverIcon: <UserIcon />,
  // },
];
