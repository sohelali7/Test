"use client";
import { IconRegistry, ImageRegistry } from "@/constants";
import Image from "next/image";
import React, { useState } from "react";

export const CommonHeader = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);

  return (
    <div className="h-20 bg-white shadow-md flex items-center justify-end px-6 gap-2">
      {/* Left Side - Notification Icon */}
      <div className="flex items-center">
        <IconRegistry.Notification customSize="w-[1.5rem] 2xl:w-[1.5vw]" />
      </div>

      {/* Right Side - Profile Section */}
      <div className="relative flex items-center gap-4 cursor-pointer">
        <Image
          src={ImageRegistry.Ellipse1}
          alt="Profile"
          width={40}
          height={40}
          className="w-10 h-10 rounded-full"
        />
        <div className="flex items-center gap-1">
          <div>
            <p className="text-gray-700 text-sm">Hello</p>
            <h1 className="text-gray-900 font-semibold">Vendor</h1>
          </div>
          <button onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
            <IconRegistry.PolygonIcon customSize="w-[0.5rem] 2xl:w-[0.8vw]" />
          </button>
        </div>

        {/* Dropdown Menu */}
        {isDropdownOpen && (
          <div className="absolute right-0 top-12 bg-white shadow-lg rounded-lg py-2 w-40 border">
            <ul className="text-sm text-gray-700">
              <li className="px-4 py-2 hover:bg-gray-100">Profile</li>
              <li className="px-4 py-2 hover:bg-gray-100">Settings</li>
              <li className="px-4 py-2 hover:bg-gray-100">Logout</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};
