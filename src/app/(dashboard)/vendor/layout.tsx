import "../../globals.css";
import { ReactQueryProvider } from "@/services/react-query";
import {
  CommonHeader,
  CommonSidebarLayout,
  RoleRedirectWrapper,
} from "@/components";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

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
          <RoleRedirectWrapper allowedRoles={["vendor"]} redirectTo="/">
            <CommonSidebarLayout sidebarLinks={vendorSidebarLinks}>
              <CommonHeader />
              {children}
              <ToastContainer />
            </CommonSidebarLayout>
          </RoleRedirectWrapper>
        </body>
      </html>
    </ReactQueryProvider>
  );
}
