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
}

export const sidebarLinks = [
  {
    path: "/admin/account",
    name: "Account",
    blueIcon: <UserIcon stroke="#0000"/>,
    hoverIcon: <UserIcon stroke="#0000"/>,
  },
  {
    path: "/admin/order-history",
    name: "Order History",
    blueIcon: <UserIcon />,
    hoverIcon: <UserIcon />,
  },
  {
    path: "/admin/wishlist",
    name: "Wishlist",
    blueIcon: <HeartIcon />,
    hoverIcon: <HeartIcon />,
  },
  {
    path: "/admin/address",
    name: "Address",
    blueIcon: <UserIcon />,
    hoverIcon: <UserIcon />,
  },
  {
    path: "/admin/saved-card",
    name: "Saved Card",
    blueIcon: <UserIcon />,
    hoverIcon: <UserIcon />,
  },
  {
    path: "/admin/logout",
    name: "Log-out",
    blueIcon: <UserIcon />,
    hoverIcon: <UserIcon />,
  },
];
