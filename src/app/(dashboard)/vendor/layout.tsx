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
  title: "Carpet-market",
  description: "This is carpet market web app",
};

const sidebarLinks = [
  {
    name: "Dashboard",
    path: "/vendor/dashboard",
    grayIcon: IconRegistry.HomeOutlineIconGray,
    blackIcon: IconRegistry.HomeOutlineIconBlack,
  },
  {
    name: "Product Management",
    path: "/vendor/product-management",
    grayIcon: IconRegistry.ProductManagementIconGray,
    blackIcon: IconRegistry.ProductManagementIconBlack,
  },
  {
    name: "Inventory Tracking",
    path: "/vendor/inventory-tracking",
    grayIcon: IconRegistry.InventoryTrackingIconGray,
    blackIcon: IconRegistry.InventoryTrackingIconBlack,
  },
  {
    name: "Financial Reports",
    path: "/vendor/financial-reports",
    grayIcon: IconRegistry.FinancialReportsIconGray,
    blackIcon: IconRegistry.FinancialReportsIconBlack,
  },
  {
    name: "Sales Performance",
    path: "/vendor/sales-performance",
    grayIcon: IconRegistry.SalesPerformanceIconGray,
    blackIcon: IconRegistry.SalesPerformanceIconBlack,
  },
  {
    name: "Vendor Profile",
    path: "/vendor/vendor-profile",
    grayIcon: IconRegistry.ProfileCircleIconGray,
    blackIcon: IconRegistry.ProfileCircleIconBlack,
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
        <body className={`${montserrat.className} flex justify-between`}>
        <RoleRedirectWrapper allowedRoles={["vendor"]} redirectTo="/">
            <SidebarLayout sidebarLinks={sidebarLinks}>
              {children}
            </SidebarLayout>
          </RoleRedirectWrapper>
        </body>
      </html>
    </ReactQueryProvider>
  );
}
