"use client";

import { ReactQueryProvider } from "@/services/react-query";
import {
  CommonHeader,
  CommonSidebarLayout,
  RoleRedirectWrapper,
} from "@/components";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { adminSidebarLinks } from "@/constants";

export function AdminClientWrapper({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ReactQueryProvider hasDevTools={false}>
      <RoleRedirectWrapper allowedRoles={["admin"]} redirectTo="/">
        <CommonSidebarLayout sidebarLinks={adminSidebarLinks}>
          <CommonHeader />
          {children}
          <ToastContainer />
        </CommonSidebarLayout>
      </RoleRedirectWrapper>
    </ReactQueryProvider>
  );
} 