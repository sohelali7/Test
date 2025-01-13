"use client";
import React from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";

import { IconRegistry } from "@/constants";

interface SidebarLink {
  path: string;
  name: string;
  grayIcon: string;
  blackIcon: string;
}

interface SidebarProps {
  sidebarLinks: SidebarLink[];
  setSidebarVisible: (arg0: boolean) => void;
}

export function Sidebar({ sidebarLinks, setSidebarVisible }: SidebarProps) {
  const pathName = usePathname();
  const route = useRouter();

  const handleNavigation = () => {
    route.push("/");
  };

  const handleRedirect = (link: string) => {
    route.push(link);
    setSidebarVisible(false); 
  };

  return (
    <aside className="flex flex-col gap-[3vw] py-[3vw] w-full h-screen">
      <div className="flex justify-center items-center self-center w-[5rem] h-[5rem] 2xl:w-[7vw] 2xl:h-[7vw]">
        <Image
          src={IconRegistry?.CarpetMarketLogo}
          alt="carpet-market-logo"
          className="w-full h-full cursor-pointer"
          onClick={handleNavigation}
        />
      </div>
      <ul className="flex flex-col gap-2 overflow-scroll sidebar-link-container">
        {sidebarLinks?.map((link, index) => {
          const isActive = pathName === link?.path;
          return (
            <li key={index}>
              <button
                onClick={() => handleRedirect(link.path)} // Corrected event handler
                className={`w-full flex items-center gap-4 px-4 py-3 2xl:px-[1vw] 2xl:py-[0.8vw] transition ${
                  isActive
                    ? "bg-backgroundlinear text-black font-semibold"
                    : "text-gray-700"
                }`}
              >
                <div className="w-[1.5rem] 2xl:w-[1.5vw] h-[1.5rem] 2xl:h-[1.5vw]">
                  <Image
                    src={isActive ? link?.blackIcon : link?.grayIcon}
                    alt={link?.name}
                    className="w-full h-full"
                  />
                </div>
                <span className="text-[1rem] 2xl:text-[1vw]">{link?.name}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

