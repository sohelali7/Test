import "../../globals.css";
import { ReactQueryProvider } from "@/services/react-query";
import { RoleRedirectWrapper, SidebarLayout } from "@/components";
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
    name: "DashBoard",
    path: "/customer/dashboard",
    grayIcon: IconRegistry.HomeOutlineIconGray,
    blackIcon: IconRegistry.HomeOutlineIconBlack,
  },
  {
    name: "Purchase History",
    path: "/customer/purchase-history",
    grayIcon: IconRegistry.PurchasehistoryGray,
    blackIcon: IconRegistry.PurchasehistoryBlack,
  },
  {
    name: "Order Status",
    path: "/customer/order-status",
    grayIcon: IconRegistry.OrdericonGray,
    blackIcon: IconRegistry.OrdericonBlack,
  },
  {
    name: "Saved Item",
    path: "/customer/saved-item",
    grayIcon: IconRegistry.SaveitemGray,
    blackIcon: IconRegistry.SaveitemBlack,
  },
  {
    name: "Account Details",
    path: "/customer/account",
    grayIcon: IconRegistry.ProfileCircleIconGray,
    blackIcon: IconRegistry.ProfileCircleIconBlack,
  },
];

export default function RootCustomerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ReactQueryProvider hasDevTools={false}>
      <html lang="en">
        <body className={`${montserrat.className} flex justify-between`}>
          <RoleRedirectWrapper allowedRoles={["user"]} redirectTo="/">
            <SidebarLayout sidebarLinks={sidebarLinks}>
              {children}
            </SidebarLayout>
          </RoleRedirectWrapper>
        </body>
      </html>
    </ReactQueryProvider>
  );
}
