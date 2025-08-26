"use client";
import { IconRegistry } from "@/constants";
import { useAuthStore } from "@/services";

import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { NotificationDropdown } from "../notification-dropdown";
import { FaRegUser } from "react-icons/fa";

export const CommonHeader = () => {
  const router = useRouter();
  const { activeSession, removeSession } = useAuthStore();
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleNavigation = async () => {
    setIsDropdownOpen(false); // ✅ logout pe bhi dropdown band ho
    await removeSession();
    router.push("/sign-in/user");
  };

  // const handleProfileNavigation = () => {
  //   router.push("/add-user");
  // };

  //  Outside click detection
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      className="h-20 2xl:h-[5vw] bg-white shadow-md flex items-center 
    lg:justify-end justify-start px-4 md:px-6 gap-2 2xl:gap-6"
    >
      {/* Left Side - Notification Dropdown */}
      <NotificationDropdown />

      {/* Right Side - Profile Section */}
      <div
        className="relative flex items-center gap-5"
        ref={dropdownRef} // reference for outside click
      >
        <FaRegUser className="w-5 h-5 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
        <div
          className="flex items-center gap-1"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        >
          <div>
            <p className="text-gray-700 font-bold text-[1rem] 2xl:text-[1.2vw]">
              Hello
            </p>
            <h1
              className="text-black font-bold text-[1.1rem] 
            2xl:text-[1.1vw] capitalize  "
            >
              {activeSession?.user?.name}
            </h1>
          </div>
          <button className="mb-5">
            <IconRegistry.PolygonIcon customSize="w-[0.9rem] 2xl:w-[0.9vw]" />
          </button>
        </div>

        {/* Dropdown Menu */}
        {isDropdownOpen && (
          <div
            className="absolute right-0 top-12 2xl:top-[3.1vw] bg-white shadow-lg 
            rounded-lg py-2 w-40 2xl:w-[12vw] border"
          >
            <ul className="text-[1rem] 2xl:text-[1.2vw] text-gray-700 ">
              {/* <li
                className="px-4 py-2 hover:bg-gray-100"
                onClick={handleProfileNavigation}
              >
                Profile
              </li> */}
              <li
                className="px-4 py-2 hover:bg-gray-100"
                onClick={handleNavigation}
              >
                Logout
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};
