"use client";
import { IconRegistry, ImageRegistry } from "@/constants";
import { useAuthStore } from "@/services";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { NotificationDropdown } from "../notification-dropdown";

export const CommonHeader = () => {
  const router = useRouter();
  const { activeSession, removeSession } = useAuthStore();
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);

  const handleNavigation = async () => {
    await removeSession();
    router.push("/sign-in/user");
  };

  // const handleProfileNavigation = () => {
  //   router.push("/add-user");
  // };

  return (
    <div
      className="h-20 2xl:h-[5vw] bg-white shadow-md flex items-center 
    lg:justify-end justify-start px-4 md:px-6 gap-2 2xl:gap-6"
    >
      {/* Left Side - Notification Dropdown */}
      <NotificationDropdown />
      {/* <div className="h-20 2xl:h-[5vw] bg-white shadow-md flex items-center lg:justify-end justify-start px-6 gap-2"> */}
      {/* Left Side - Notification Icon */}
      {/* <div className="flex items-center">
        <IconRegistry.Notification customSize="w-[1.5rem] 2xl:w-[1.7vw]" />
      </div> */}

      {/* Right Side - Profile Section */}
      <div className="relative flex items-center gap-4 cursor-pointer">
        <Image
          src={ImageRegistry.Ellipse1}
          alt="Profile"
          width={40}
          height={40}
          className="w-10 h-10 2xl:w-[2.7vw] 2xl:h-[2.7vw] rounded-full"
        />
        <div
          className="flex items-center gap-1"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        >
          <div>
            <p className="text-gray-700 text-[0.8rem] md:text-[1rem] 2xl:text-[1.2vw]">
              Hello
            </p>
            <h1
              className="text-gray-900 font-semibold text-[0.9rem] md:text-[1.1rem] 
            2xl:text-[1.1vw] capitalize "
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
