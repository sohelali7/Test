"use client";

import { ReactQueryProvider } from "@/services/react-query";
import {
  CommonHeader,
  CommonSidebarLayout,
  RoleRedirectWrapper,
} from "@/components";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { vendorSidebarLinks } from "@/constants";

export function VendorClientWrapper({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ReactQueryProvider hasDevTools={false}>
      <RoleRedirectWrapper allowedRoles={["vendor"]} redirectTo="/">
        <CommonSidebarLayout sidebarLinks={vendorSidebarLinks}>
          <CommonHeader />
          {children}
          <ToastContainer />
        </CommonSidebarLayout>
      </RoleRedirectWrapper>
    </ReactQueryProvider>
  );
} 