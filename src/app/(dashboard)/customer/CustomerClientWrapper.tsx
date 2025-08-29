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

export function CustomerClientWrapper({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Breadcrumbs update dynamically
  const breadcrumbs = [
    { label: "Dashboard", href: "#" },
    // { label: activeLink },
  ];

  return (
    <ReactQueryProvider hasDevTools={false}>
      <Header />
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
          <SidebarLayout sidebarLinks={sidebarLinks}>{children}</SidebarLayout>

          <ToastContainer />
        </RoleRedirectWrapper>
      </div>
      <SupportDesk />
      <Footer />
    </ReactQueryProvider>
  );
}
