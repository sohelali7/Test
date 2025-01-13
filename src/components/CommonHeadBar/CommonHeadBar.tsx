"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { FaUser, FaShoppingBasket, FaBars } from "react-icons/fa";
import { RxCross1 } from "react-icons/rx";

import { ImageRegistry } from "@/constants";

type THeadBarProps = {
  title: string;
};

const menuData = [
  {
    id: 1,
    label: "Order details",
    path: "/customer/order-history",
  },
  {
    id: 2,
    label: "Favourite",
    path: "/favourite-items",
  },
  {
    id: 3,
    label: "Reports",
    path: "/generate-report",
  },
  {
    id: 4,
    label: "Logout",
    path: "/",
  },
];

export function CommonHeadBar({ title }: THeadBarProps) {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  const [titleName, setTitleName] = useState<string[]>([]);

  const handleNavigation = (path: string) => {
    router.push(path);
  };

  const handleClick = () => {
    router.push("/shopping-carpet");
  };

  useEffect(() => {
    const checkScreenSize = () => {
      // Detect small screens based on a threshold (e.g., 320px)
      const smallScreen = matchMedia("(max-width: 320px)").matches;
      setIsSmallScreen(smallScreen);

      // Update the title name for small screens
      if (smallScreen && title.includes(" ")) {
        setTitleName(title.split(" "));
      } else {
        setTitleName([]);
      }
    };

    checkScreenSize(); // Initial check
    const resizeListener = () => checkScreenSize();

    // Listen for screen size changes
    const mediaQueryList = matchMedia("(max-width: 320px)");
    mediaQueryList.addEventListener("change", resizeListener);

    return () => {
      // Cleanup listener
      mediaQueryList.removeEventListener("change", resizeListener);
    };
  }, [title]);

  return (
    <section className="flex flex-row items-center px-4 md:px-10 xl:px-[6vw] py-[2vw] gap-4">
      {/* Title */}
      <div className="flex flex-row justify-center items-center w-[55%] md:w-[28%] xl:w-[20%] text-[#656565] text-[1.4rem] 2xl:text-[1.7vw]">
        <Image
          src={ImageRegistry?.headerLogoIcon}
          alt="logo"
          onClick={() => handleNavigation("/")}
          className="md:w-[70px] w-[30%] md:h-[70px] h-[40px] object-contain cursor-pointer"
        />
        {isSmallScreen ? (
          <div className="flex flex-col justify-center items-center">
            {titleName?.map((word) => (
              <div key={word} className="text-nowrap text-base md:text-xl ml-5">
                {word}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-nowrap text-base md:text-xl ml-5">{title}</div>
        )}
      </div>

      {/* Divider */}
      <div className="w-[20%] md:w-[60%] self-center xl:w-[80%] h-[1px] bg-backgroundlinear ml-8" />

      {/* Right Section - Icons */}
      <div className="relative">
        <div className="flex justify-between items-center bg-white gap-2">
          <FaUser className="text-xl text-gray-600" />
          <FaShoppingBasket
            className="text-lg text-gray-600 cursor-pointer"
            onClick={handleClick}
          />
          {isVisible ? (
            <RxCross1
              size={24}
              className="text-xl cursor-pointer"
              onClick={() => setIsVisible(false)}
            />
          ) : (
            <FaBars
              size={24}
              className="text-xl cursor-pointer"
              onClick={() => setIsVisible(true)}
            />
          )}
        </div>

        {/* Dropdown Menu */}
        {isVisible && (
          <div className="absolute z-10 right-0 top-full w-48 bg-white">
            <ul className="right-0 mt-2 w-48 text-gray-600">
              {menuData?.map((item) => (
                <li
                  key={item?.id}
                  className="border-b-2 border-gray-600 p-3 text-center hover:bg-gray-100 cursor-pointer"
                  onClick={() => handleNavigation(item?.path)}
                >
                  {item?.label}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
