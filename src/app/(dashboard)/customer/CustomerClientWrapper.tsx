"use client";

import { ReactQueryProvider } from "@/services/react-query";
import {
  Footer,
  Header,
  HeadingTitle,
  RoleRedirectWrapper,
  SidebarLayout,
  SupportDesk,
  CommonHero,
  Categories,
} from "@/components";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { sidebarLinks } from "@/constants";

import "react-toastify/dist/ReactToastify.css";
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
      {/* 🔹 Fixed Header */}
      <div className="fixed top-0 left-0 w-full z-[9999] bg-white h-[250px] lg:h-[110px]">
        <Header />
      </div>

      {/* 🔹 Page content below header */}
      <div className="pt-[250px] lg:pt-[110px]">
        <Categories />
        <CommonHero breadcrumbs={breadcrumbs} />

        <div className="relative px-2 md:px-10 2xl:px-[2vw]">
          <div className="py-6 2xl:py-[1.5vw]">
            <HeadingTitle
              title="Settings"
              subtitle="Dashboard"
              products={false}
            />
          </div>

          <RoleRedirectWrapper allowedRoles={["user"]} redirectTo="/">
            <div className="relative flex">
              <SidebarLayout
                sidebarLinks={sidebarLinks}
                onLinkClick={(label) => setActiveLink(label)}
              >
                {children}
                <ToastContainer />
              </SidebarLayout>
            </div>
          </RoleRedirectWrapper>
        </div>

        <SupportDesk />
        <Footer />
      </div>
    </ReactQueryProvider>
  );
}
