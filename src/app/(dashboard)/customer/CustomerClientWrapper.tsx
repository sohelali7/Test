"use client";

import { ReactQueryProvider } from "@/services/react-query";
import {
  Footer,
  Header,
  Categories,
  HeadingTitle,
  RoleRedirectWrapper,
  SidebarLayout,
  SupportDesk,
  CommonHero,
} from "@/components";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { sidebarLinks } from "@/constants";

import "react-toastify/dist/ReactToastify.css";

export function CustomerClientWrapper({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const breadcrumbs = [{ label: "Dashboard", href: "#" }];

  return (
    <ReactQueryProvider hasDevTools={false}>
      {/* 🔹 Fixed Header */}
      <div className="fixed top-0 left-0 w-full z-[9999] bg-white">
        <Header />
      </div>

      {/* 🔹 Page content below header */}
      <div className="pt-[78%] md:pt-[15rem] lg:pt-[7rem] xl:pt-[7rem] 2xl:pt-[7vw]">
        <Categories />
        <CommonHero breadcrumbs={breadcrumbs} />

        <div className="relative px-2 md:px-10 2xl:px-[6vw]">
          <div className="py-[2vw]">
            <HeadingTitle
              title="Settings"
              subtitle="Dashboard"
              products={false}
            />
          </div>

          <RoleRedirectWrapper allowedRoles={["user"]} redirectTo="/">
            <SidebarLayout sidebarLinks={sidebarLinks}>
              {children}
              <ToastContainer />
            </SidebarLayout>
          </RoleRedirectWrapper>
        </div>

        <SupportDesk />
        <Footer />
      </div>
    </ReactQueryProvider>
  );
}
