import "../../globals.css";
import { ReactQueryProvider } from "@/services/react-query";
import { CommonHeader, CommonSidebarLayout, RoleRedirectWrapper } from "@/components";
import { IconRegistry } from "@/constants";
// import { Montserrat } from "next/font/google";
import { Metadata } from "next";

// const montserrat = Montserrat({
//   subsets: ["latin"],
// });

export const metadata: Metadata = {
  title: "Asrae",
  description: "This is carpet market web app",
};

const sidebarLinks = [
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
    name: "Inventory",
    path: "/vendor/inventory",
    grayIcon: (
      <IconRegistry.InventoryIcon customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
    ),
  },
  {
    id:7,
    name: "Support",
    path: "/vendor/support",
    grayIcon: (
      <IconRegistry.SidebarSupportIcon customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
    ),
  },
  {
    id:8,
    name: "Settings",
    path: "/vendor/account",
    grayIcon: (
      <IconRegistry.SidebarSettingIcon customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
    ),
  },
];

export default function RootVendorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ReactQueryProvider hasDevTools={false}>
      <html lang="en">
        <body className="flex justify-between">
          <RoleRedirectWrapper>
            <CommonSidebarLayout sidebarLinks={sidebarLinks}>
              <CommonHeader />
              {children}
            </CommonSidebarLayout>
          </RoleRedirectWrapper>
        </body>
      </html>
    </ReactQueryProvider>
  );
}
