import "../../globals.css";
import { ReactQueryProvider } from "@/services/react-query";
import { CommonHeader, CommonSidebarLayout, RoleRedirectWrapper } from "@/components";
import { vendorSidebarLinks } from "@/constants";
import { Metadata } from "next";


export const metadata: Metadata = {
  title: "Asrae",
  description: "This is carpet market web app",
};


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
            <CommonSidebarLayout sidebarLinks={vendorSidebarLinks}>
              <CommonHeader />
              {children}
            </CommonSidebarLayout>
          </RoleRedirectWrapper>
        </body>
      </html>
    </ReactQueryProvider>
  );
}
