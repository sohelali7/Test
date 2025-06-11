

import { ReactNode } from "react";
import { IconRegistry } from "./icons-registry";


// sidebar constant data interface
interface ISidebarLink {
    id: number;
    name: string;
    path: string;
    grayIcon: ReactNode
  }


// constant data for sidebar
export const vendorSidebarLinks: ISidebarLink[] = [
  {
    id:1,
    name: "Dashboard",
    path: "/vendor/dashboard",
    grayIcon: <IconRegistry.DashboardIcon customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />,
  },
  {
    id:2,
    name: "Orders",
    path: "/vendor/orders",
    grayIcon: <IconRegistry.OrdersIcon customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />,
  },
  {
    id:3,
    name: "Booking",
    path: "/vendor/booking",
    grayIcon: <IconRegistry.CalendarIcon customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />,
  },
  {
    id:4,
    name: "Services",
    path: "/vendor/services",
    grayIcon: <IconRegistry.ServicesIcon customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />,
  },
  {
    id:5,
    name: "Products",
    path: "/vendor/products",
    grayIcon: <IconRegistry.ProductIcon customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />,
  },
   {
      id:6,
      name: "Refund & Return",
      path: "/vendor/refund-return",
      grayIcon: (
        <IconRegistry.InventoryIcon customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
      ),
    },
  {
    id:7,
    name: "Inventory",
    path: "/vendor/inventory",
    grayIcon: (
      <IconRegistry.InventoryIcon customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
    ),
  },
  {
    id:8,
    name: "Support",
    path: "/vendor/support",
    grayIcon: (
      <IconRegistry.SidebarSupportIcon customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
    ),
  },
  {
    id:9,
    name: "Settings",
    path: "/vendor/account",
    grayIcon: (
      <IconRegistry.SidebarSettingIcon customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
    ),
  },
];