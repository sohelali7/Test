import { HeartIcon, UserIcon } from "@/features";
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
}

export const sidebarLinks = [
  {
    path: "/customer/account",
    name: "Account",
    blueIcon: <UserIcon stroke="#0000" />,
    hoverIcon: <UserIcon stroke="#0000" />,
  },
  {
    path: "/customer/order-history",
    name: "Order History",
    blueIcon: <UserIcon />,
    hoverIcon: <UserIcon />,
  },
  {
    path: "/customer/wishlist",
    name: "Wishlist",
    blueIcon: <HeartIcon />,
    hoverIcon: <HeartIcon />,
  },
  {
    path: "/customer/address",
    name: "Address",
    blueIcon: <UserIcon />,
    hoverIcon: <UserIcon />,
  },
  {
    path: "/customer/saved-card",
    name: "Saved Card",
    blueIcon: <UserIcon />,
    hoverIcon: <UserIcon />,
  },
  {
    path: "/customer/logout",
    name: "Log-out",
    blueIcon: <UserIcon />,
    hoverIcon: <UserIcon />,
  },
];
