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
import { useState } from "react";

export function CustomerClientWrapper({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [activeLink, setActiveLink] = useState("Account");
  // Breadcrumbs update dynamically
  const breadcrumbs = [
    { label: "Dashboard", href: "#" },
    { label: activeLink },
  ];

  return (
    <ReactQueryProvider hasDevTools={false}>
      <Header />
      <Categories />
      <CommonHero breadcrumbs={breadcrumbs} />
      <div className="relative px-2 md:px-10  ">
        <div className="py-[2vw]">
          <HeadingTitle
            title="Settings"
            subtitle="Dashboard"
            products={false}
          />
        </div>
        <RoleRedirectWrapper allowedRoles={["user"]} redirectTo="/">
          <SidebarLayout
            sidebarLinks={sidebarLinks}
            onLinkClick={(label) => setActiveLink(label)}
          >
            {children}
          </SidebarLayout>

          <ToastContainer />
        </RoleRedirectWrapper>
      </div>
      <SupportDesk />
      <Footer />
    </ReactQueryProvider>
  );
}
