"use client";
import React, { ReactNode } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { ImageRegistry } from "@/constants";
import { useAuthStore } from "@/services";

// interface for sidebar links
interface SidebarLink {
  id: number;
  path: string;
  name: string;
  grayIcon?: ReactNode;
  blackIcon?: string;
}

// interface for sidebar props
interface SidebarProps {
  sidebarLinks: SidebarLink[];
  setSidebarVisible: (arg0: boolean) => void;
}

export function CommonSidebar({
  sidebarLinks,
  setSidebarVisible,
}: SidebarProps) {
  // Get the current pathname and router from Next.js
  const pathName = usePathname();
  const route = useRouter();
  const { activeSession } = useAuthStore();

  /**
   * Handle navigation to the home page when the logo is clicked.
   *
   * This will push the user to the root URL (`/`).
   */
  const handleNavigation = () => {
    if (activeSession?.user?.role === "user") {
      route.push("/");
    }
  };

  /**
   * Handle navigation to a specific link and hide the sidebar.
   * 
   - The path of the link to navigate to.
   */
  const handleRedirect = (link: string) => {
    route.push(link);
    setSidebarVisible(false); // Close the sidebar after redirecting
  };
  return (
    <aside
      className="flex flex-col gap-[3vw] z-50 py-[3vw] w-full h-screen lg:w-[16rem] xl:w-full  lg:h-full
     bg-darkPurple "
    >
      {/* Logo section */}
      <div className="flex justify-center items-center self-center w-[70%] xl:w-[60%] 2xl:w-[50%]">
        <Image
          src={ImageRegistry.AsraeLogo}
          alt="Asrae Market PlaceLogo"
          className="w-full h-full cursor-pointer"
          onClick={handleNavigation}
        />
      </div>
      {/* Sidebar links */}
      <ul className="flex flex-col gap-2 overflow-scroll sidebar-link-container">
        {sidebarLinks?.map((link) => {
          const isActive = pathName === link?.path;
          return (
            <li key={link.id} className={`flex justify-start items-center`}>
              <div
                onClick={() => handleRedirect(link.path)} // Corrected event handler
                className={`flex w-full items-center gap-4 px-4 py-3 2xl:px-[1vw] 2xl:py-[0.8vw] transition ${
                  isActive
                    ? "bg-customLightPurple  text-white font-semibold"
                    : "text-white"
                }`}
              >
                <span>{link?.grayIcon}</span>
                <span className="text-[1.2rem] 2xl:text-[1.2vw]">
                  {link?.name}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
