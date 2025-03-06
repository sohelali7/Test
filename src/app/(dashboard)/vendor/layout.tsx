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
    name: "Dashboard",
    path: "#",
    grayIcon: <IconRegistry.DashboardIcon customSize="w-[2rem] h-[2rem] 2xl:w-[3vw] 2xl:h-[3vw]"/>
  },
  {
    name: "Orders",
    path: "#",
    grayIcon: <IconRegistry.OrdersIcon customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]"/>
  },
  {
    name: "Booking",
    path: "#",
    grayIcon: <IconRegistry.CalendarIcon customSize="w-[2rem] h-[2rem] 2xl:w-[2vw] 2xl:h-[2vw]"/>
  },
  {
    name: "Services",
    path: "#",
    grayIcon: <IconRegistry.ServicesIcon customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]"/>
  },
  {
    name: "Products",
    path: "#",
    grayIcon: <IconRegistry.ProductIcon customSize="w-[1rem] h-[1rem] 2xl:w-[1vw] 2xl:h-[1vw]"/>
  },
  {
    name: "Inventory",
    path: "#",
    grayIcon: <IconRegistry.InventoryIcon customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]"/>
  },
  {
    name: "Support",
    path: "#",
    grayIcon: <IconRegistry.SidebarSupportIcon customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]"/>
  },
  {
    name: "Settings",
    path: "#",
    grayIcon: <IconRegistry.SidebarSettingIcon customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]"/>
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
               <CommonHeader/>
              {children}
            </CommonSidebarLayout>
          </RoleRedirectWrapper>
        </body>
      </html>
    </ReactQueryProvider>
  );
}