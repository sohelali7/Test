"use client";
import React, { JSX, ReactNode, useState } from "react";
import { CommonSidebar } from "@/components";
import { FiMenu, FiX } from "react-icons/fi";

/**
 * Type for individual sidebar link items.
 */
interface SidebarLink {
  id: number;
  name: string;
  path: string;
  grayIcon: ReactNode;
}
/**
 * Props for the SidebarLayout component.
 */
export interface ISidebarLayoutProps {
  /** Children components to be rendered within the main content area */
  children: React.ReactNode;
  sidebarLinks: SidebarLink[];
}

/**
 * SidebarLayout component renders a responsive layout with a toggleable sidebar.
 *
 * This component supports responsive design:
 * - The sidebar is hidden by default on smaller screens and can be toggled via a menu button.
 * - On larger screens, the sidebar is always visible.
 *
 * @param {ISidebarLayoutProps} props - Props containing children elements.
 * @returns {JSX.Element} The rendered SidebarLayout component.
 */
export function CommonSidebarLayout({
  children,
  sidebarLinks,
}: ISidebarLayoutProps): JSX.Element {
  //state for open and close sidebar
  const [isSidebarVisible, setSidebarVisible] = useState<boolean>(false);

  return (
    <div className="w-full flex justify-end gap-8 md:gap-[2vw]">
      <div className="w-full lg:hidden absolute top-[4.5%] md:top-8 px-4 md:px-10 left-0 flex justify-end">
        {/* toggle button */}
        <button
          onClick={() => setSidebarVisible((prev) => !prev)}
          aria-label="Toggle Sidebar"
        >
          {isSidebarVisible ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>
      <div
        className={`${
          isSidebarVisible
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        } fixed lg:fixed top-0 left-0 w-[80%] cursor-pointer  md:w-[50%] lg:w-[17.5%] xl:w-[20%] h-full bg-[#F9F9F9] z-40 shadow transition-transform duration-300 ease-in-out scrollbar-none`}
      >
        {/* Sidebar toggle button (visible only on smaller screens) */}
        <CommonSidebar
          sidebarLinks={sidebarLinks}
          setSidebarVisible={setSidebarVisible}
        />
      </div>
      {/* Main content area */}
      <div className="w-full lg:w-[75%] xl:w-[80%]">{children}</div>
    </div>
  );
}
