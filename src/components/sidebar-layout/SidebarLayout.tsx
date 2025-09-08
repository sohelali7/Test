"use client";
import React, { useState, useEffect, useRef } from "react";
import { Sidebar } from "@/components";
import { ISidebarLayoutProps } from "@/constants";
import { RxCross1 } from "react-icons/rx";
import { BiMenuAltRight } from "react-icons/bi";

export function SidebarLayout({
  children,
  sidebarLinks,
  onLinkClick,
}: ISidebarLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  // ✅ Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(e.target as Node)
      ) {
        setIsSidebarOpen(false);
      }
    };
    if (isSidebarOpen)
      document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isSidebarOpen]);

  return (
    <div className="relative w-full flex ">
      {/* Mobile Hamburger Button */}
      <div className="lg:hidden absolute -top-20 left-4 z-[1001] md:z-[9999]  bg-black text-white p-2 rounded-md">
        <button onClick={toggleSidebar}>
          <BiMenuAltRight size={24} />
        </button>
      </div>

      <div
        ref={sidebarRef}
        className={`fixed inset-y-0 left-0 bg-white w-[75%] md:w-[30%] 
          lg:w-[17.5%] xl:w-[25%] h-full z-[9998] top-[15rem] md:top-0
          transition-transform duration-300 ease-in-out scrollbar-none
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:relative`}
      >
        {/* Close Icon for Mobile */}
        <div className="lg:hidden flex justify-end p-6">
          <RxCross1
            size={28}
            className="cursor-pointer"
            onClick={toggleSidebar}
          />
        </div>
        <Sidebar
          sidebarLinks={sidebarLinks}
          onLinkClick={(label: string) => {
            onLinkClick?.(label); 
            setIsSidebarOpen(false);
          }}
        />
      </div>

      {/* Main Content */}
      <div className="w-full xl:w-[75%] p-4 2xl:p-[1vw]">{children}</div>
    </div>
  );
}
