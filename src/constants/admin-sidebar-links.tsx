import { IconRegistry } from "./icons-registry";
import { ReactNode } from "react";

// sidebar constant data interface
interface ISidebarLink {
    id: number;
    name: string;
    path: string;
    grayIcon: ReactNode
  }


// constant data for sidebar
export const adminSidebarLinks: ISidebarLink[] = [
  {
    id: 1,
    name: "Dashboard",
    path: "/admin/dashboard",
    grayIcon: (
      <IconRegistry.DashboardIcon customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
    ),
  },
  {
    id: 2,
    name: "Orders & Services",
    path: "/admin/orders",
    grayIcon: (
      <IconRegistry.OrdersIcon customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
    ),
  },
  {
    id: 3,
    name: "Manage User",
    path: "/admin/manage-users",
    grayIcon: (
      <IconRegistry.ManageUserIcon customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
    ),
  },
  {
    id: 4,
    name: "Booking",
    path: "/admin/booking",
    grayIcon: (
      <IconRegistry.CalendarIcon customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
    ),
  },
  {
    id: 5,
    name: "Services",
    path: "/admin/services",
    grayIcon: (
      <IconRegistry.ServicesIcon customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
    ),
  },
  {
    id: 6,
    name: "Products",
    path: "/admin/products",
    grayIcon: (
      <IconRegistry.ProductIcon customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
    ),
  },
  {
    id: 7,
    name: "Inventory",
    path: "/admin/inventory",
    grayIcon: (
      <IconRegistry.InventoryIcon customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
    ),
  },
  {
    id: 8,
    name: "Category",
    path: "/admin/category",
    grayIcon: (
      <IconRegistry.InventoryIcon customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
    ),
  },
  {
    id: 9,
    name: "Sub Category",
    path: "/admin/subcategory",
    grayIcon: (
      <IconRegistry.InventoryIcon customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
    ),
  },
  {
    id: 10,
    name: "Report",
    path: "/admin/report",
    grayIcon: (
      <IconRegistry.ReportIcon customSize="w-[1.6rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
    ),
  },
  {
    id: 11,
    name: "Refund & Return",
    path: "/admin/refund-return",
    grayIcon: (
      <IconRegistry.RefundIcon customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
    ),
  },
  // {
  //   id: 12,
  //   name: "Support",
  //   path: "/admin/",
  //   grayIcon: (
  //     <IconRegistry.SidebarSupportIcon customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
  //   ),
  // },
  // {
  //   id: 13,
  //   name: "Settings",
  //   path: "/admin/",
  //   grayIcon: (
  //     <IconRegistry.SidebarSettingIcon customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
  //   ),
  // },
];