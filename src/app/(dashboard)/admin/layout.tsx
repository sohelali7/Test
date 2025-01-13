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
    name: "Dashboard",
    path: "/admin/dashboard",
    grayIcon: IconRegistry.HomeOutlineIconGray,
    blackIcon: IconRegistry.HomeOutlineIconBlack,
  },
  {
    name: "Vendor Management",
    path: "/admin/vendor-management",
    grayIcon: IconRegistry.ProductManagementIconGray,
    blackIcon: IconRegistry.ProductManagementIconBlack,
  },
  {
    name: "Product Moderation",
    path: "/admin/product-moderation",
    grayIcon: IconRegistry.InventoryTrackingIconGray,
    blackIcon: IconRegistry.InventoryTrackingIconBlack,
  },
  {
    name: "Reports",
    path: "/admin/financial-reports",
    grayIcon: IconRegistry.FinancialReportsIconGray,
    blackIcon: IconRegistry.FinancialReportsIconBlack,
  },
  {
    name: "Policies",
    path: "/admin/policies",
    grayIcon: IconRegistry.SalesPerformanceIconGray,
    blackIcon: IconRegistry.SalesPerformanceIconBlack,
  },
  {
    name: "Settings",
    path: "/admin/settings",
    grayIcon: IconRegistry.ProfileCircleIconGray,
    blackIcon: IconRegistry.ProfileCircleIconBlack,
  },
  {
    name: "Orders History",
    path: "/admin/orders-history",
    grayIcon: IconRegistry.FinancialReportsIconGray,
    blackIcon: IconRegistry.FinancialReportsIconBlack,
  },
  {
    name: "All Complaint",
    path: "/admin/all-complaint",
    grayIcon: IconRegistry.FinancialReportsIconGray,
    blackIcon: IconRegistry.FinancialReportsIconBlack,
  },
  {
    name: "Categories",
    path: "/admin/category",
    grayIcon: IconRegistry.FinancialReportsIconGray,
    blackIcon: IconRegistry.FinancialReportsIconBlack,
  },
  {
    name: "Sub Categories",
    path: "/admin/sub-category",
    grayIcon: IconRegistry.FinancialReportsIconGray,
    blackIcon: IconRegistry.FinancialReportsIconBlack,
  },
  {
    name: "Units",
    path: "/admin/all-units",
    grayIcon: IconRegistry.FinancialReportsIconGray,
    blackIcon: IconRegistry.FinancialReportsIconBlack,
  },
];

export default function RootAdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ReactQueryProvider hasDevTools={false}>
      <html lang="en">
        <body className={`${montserrat.className} flex justify-between`}>
          <RoleRedirectWrapper allowedRoles={["admin"]} redirectTo="/">
            <SidebarLayout sidebarLinks={sidebarLinks}>
              {children}
            </SidebarLayout>
          </RoleRedirectWrapper>
        </body>
      </html>
    </ReactQueryProvider>
  );
}
