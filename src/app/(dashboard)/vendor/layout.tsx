import "../../globals.css";
import { ReactQueryProvider } from "@/services/react-query";
import { CommonSidebarLayout, RoleRedirectWrapper, SidebarLayout } from "@/components";
import { IconRegistry } from "@/constants";
import { Montserrat } from "next/font/google";
import { Metadata } from "next";

const montserrat = Montserrat({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Asrae",
  description: "This is carpet market web app",
};

const sidebarLinks = [
  {
    name: "Dashboard",
    path: "#",
    grayIcon: <IconRegistry.DashboardIcon customSize="w-[4rem] h-[4rem] 2xl:w-[7vw] 2xl:h-[5vw]"/>
  },
  {
    name: "Orders",
    path: "#",
    grayIcon: <IconRegistry.OrdersIcon customSize="w-[4rem] h-[4rem] 2xl:w-[7vw] 2xl:h-[5vw]"/>
  },
  {
    name: "Booking",
    path: "#",
    grayIcon: <IconRegistry.CalendarIcon customSize="w-[4rem] h-[4rem] 2xl:w-[7vw] 2xl:h-[5vw]"/>
  },
  {
    name: "Services",
    path: "#",
    grayIcon: <IconRegistry.ServicesIcon customSize="w-[4rem] h-[4rem] 2xl:w-[7vw] 2xl:h-[5vw]"/>
  },
  {
    name: "Products",
    path: "#",
    grayIcon: <IconRegistry.ProductIcon customSize="w-[2.5rem] h-[2.5rem] 2xl:w-[7vw] 2xl:h-[5vw]"/>
  },
  {
    name: "Inventory",
    path: "#",
    grayIcon: <IconRegistry.InventoryIcon customSize="w-[2.5rem] h-[2.5rem] 2xl:w-[7vw] 2xl:h-[5vw]"/>
  },
  {
    name: "Support",
    path: "#",
    grayIcon: <IconRegistry.SidebarSupportIcon customSize="w-[2.5rem] h-[2.5rem] 2xl:w-[7vw] 2xl:h-[5vw]"/>
  },
  {
    name: "Settings",
    path: "#",
    grayIcon: <IconRegistry.SidebarSettingIcon customSize="w-[2.5rem] h-[2.5rem] 2xl:w-[7vw] 2xl:h-[5vw]"/>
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
        <body className='flex justify-between'>
        <RoleRedirectWrapper >
            <CommonSidebarLayout sidebarLinks={sidebarLinks}>
              {children}
            </CommonSidebarLayout>
          </RoleRedirectWrapper>
        </body>
      </html>
    </ReactQueryProvider>
  );
}