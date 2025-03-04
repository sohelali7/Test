"use client";
import React, { JSX, useState } from "react";
import { Sidebar } from "@/components";
import { ISidebarLayoutProps } from "@/constants";
// import RootAdminLayout from "@/app/(dashboard)/admin/layout";
import { RxCross1 } from "react-icons/rx";
import { BiMenuAltRight } from "react-icons/bi";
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
export function SidebarLayout({
  children,
  sidebarLinks,
}: ISidebarLayoutProps): JSX.Element {
  //state for toggle the visibility of the sidebar
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  //function for toggle the visibility of the sidebar
  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  return (
    <div className="relative w-full flex ">
      {/* <RootAdminLayout isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar}/> */}
      {/* Mobile Sidebar Toggle Button */}
      <button
        className="md:hidden absolute bottom-[53rem] left-2 z-50 p-2 bg-gray-800 text-white rounded-md"
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
      >
        {isSidebarOpen ? (
          <RxCross1
            size={24}
            className="text-xl flex lg:hidden cursor-pointer "
          />
        ) : (
          <BiMenuAltRight
            size={24}
            className="cursor-pointer flex lg:hidden"
            onClick={toggleSidebar}
          />
        )}
      </button>
      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 bg-white w-[75%] md:w-[50%] 
          lg:w-[26%] xl:w-[20%] h-full z-50 
          transition-transform duration-300 ease-in-out scrollbar-none 
          ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          } md:translate-x-0 md:relative`}
      >
        <Sidebar sidebarLinks={sidebarLinks} />
      </div>
      {/* Main Content */}
      <div className="w-full lg:w-[75%] xl:w-[80%] p-4">{children}</div>
         
    </div>
  );
}
