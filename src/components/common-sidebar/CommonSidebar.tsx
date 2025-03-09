"use client";
import React, { ReactNode } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {  ImageRegistry } from "@/constants";

interface SidebarLink {
  id: number;
  path: string;
  name: string;
  grayIcon?: ReactNode;
  blackIcon?: string;
}

interface SidebarProps {
  sidebarLinks: SidebarLink[];
  setSidebarVisible: (arg0: boolean) => void;
}

export function CommonSidebar({
  sidebarLinks,
  setSidebarVisible,
}: SidebarProps) {
  const pathName = usePathname();
  const route = useRouter();

  const handleNavigation = () => {
    route.push("/");
  };

  const handleRedirect = (link: string) => {
    route.push(link);
    setSidebarVisible(false);
  };
console.log("sidebarLinks",sidebarLinks)
  return (
    <aside className="flex flex-col gap-[3vw] py-[3vw] w-full h-screen  bg-darkPurple ">
      <div className="flex justify-center items-center self-center w-[70%] xl:w-[60%] 2xl:w-[50%]">
        <Image
          src={ImageRegistry.AsraeLogo}
          alt="Asrae Market PlaceLogo"
          className="w-full h-full cursor-pointer"
          onClick={handleNavigation}
        />
      </div>
      <ul className="flex flex-col gap-2 overflow-scroll sidebar-link-container">
        {sidebarLinks?.map((link) => {
        
          const isActive = pathName === link?.path;
          return (
            <li key={link.id}>
              <div
        
                onClick={() => handleRedirect(link.path)} // Corrected event handler
                className={` flex items-center gap-4 px-4 py-3 2xl:px-[1vw] 2xl:py-[0.8vw] transition ${
                  isActive
                    ? "bg-customLightPurple rounded-md text-white font-semibold mx-2 "
                    : "text-white"
                }`}
              >
                <span className=" ">
                {link?.grayIcon}
                </span>
                <span className="text-[1.2rem] 2xl:text-[1.2vw]">{link?.name}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
