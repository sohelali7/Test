"use client";

import React, { useEffect, useState } from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { SlMenu } from "react-icons/sl";

import CarpetMarketLogo from "../../../public/icons/carpet-market-logo-with-name.svg";
import SupplierIconBlack from "../../../public/icons/supplier-icon-black.svg";
import CustomerIconBlack from "../../../public/icons/customer-icon-black.svg";
import MyCartIconBlack from "../../../public/icons/my-cart-icon-black.svg";
import { useAuthStore } from "@/services";
import { RxCross1 } from "react-icons/rx";

export interface MenuItem {
  name: string;
  label: string;
  href: string;
  icon: StaticImageData;
}
export const menuItems: MenuItem[] = [
  {
    name: "supplier",
    label: "Supplier",
    href: "/vendor/dashboard",
    icon: SupplierIconBlack,
  },
  {
    name: "customer",
    label: "Customer",
    href: "/customer/dashboard",
    icon: CustomerIconBlack,
  },
  {
    name: "my-cart",
    label: "My Cart",
    href: "/my-cart",
    icon: MyCartIconBlack,
  },
];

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

const languages = [
  { code: "EN", label: "English" },
  { code: "ES", label: "Spanish" },
  { code: "FR", label: "French" },
  { code: "DE", label: "German" },
];

export function Header() {
  const { activeSession, removeSession } = useAuthStore();

  const router = useRouter();
  const pathName = usePathname();
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [targetHref, setTargetHref] = useState<string | null>(null);
  const [languageDropdown, setLanguageDropdown] = useState<boolean>(false);
  const [currentLanguage, setCurrentLanguage] = useState<string>("EN");

  const scrollToSection = (href: string) => {
    const element = document.getElementById(href);
    if (element) {
      const offset = 100;
      const offsetPosition = element.offsetTop - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  const handleNavigationClick = (
    item: MenuItem,
    event: React.MouseEvent<HTMLAnchorElement, MouseEvent>
  ) => {
    event.preventDefault();
    setIsVisible(false);
    if (activeSession) {
      router.push(item.href);
    } else {
      router.push(`/sign-in?userRole=${item.name}`);
    }
  };

  useEffect(() => {
    if (pathName === "/" && targetHref) {
      scrollToSection(targetHref);
      setTargetHref(null);
    }
  }, [pathName, targetHref]);

  const handleNavigation = (path: string) => {
    router.push(path);
  };

  const handleLanguageChange = (lang: string) => {
    setCurrentLanguage(lang);
    setLanguageDropdown(false);
  };

  const handleLogout = () => {
    removeSession();
    router.push("/");
  };

  const handleRedirectToLogin = () => {
    router.push("/sign-in");
  };

  return (
    <header className="bg-backgroundlinear w-full">
      <div className="flex justify-between items-center relative px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[1vw]">
        <div className="w-[10rem] lg:w-[15vw]">
          <Image
            src={CarpetMarketLogo}
            alt="carpet-market-logo"
            className="w-full h-full"
          />
        </div>
        <div
          className={`lg:flex lg:translate-y-0 translate-y-[-150%] duration-300 flex-col lg:flex-row max-lg:absolute max-lg:top-full max-lg:left-0 max-lg:py-6 max-md:px-4 max-lg:px-10 max-lg:z-20 max-lg:w-full max-lg:shadow-xl max-lg:bg-backgroundlinear gap-4 lg:gap-[6vw]`}
        >
          {menuItems?.map((item: MenuItem) => (
            <Link
              key={item?.name}
              href=""
              onClick={(e) => handleNavigationClick(item, e)}
              className={`flex flex-col justify-center items-center cursor-pointer w-fit ${
                pathName === item.href ? "border-b-2 border-primary" : " "
              }`}
            >
              <div>
                <Image
                  src={item?.icon}
                  alt={item?.name}
                  className="w-full h-full"
                />
              </div>
              <h1 className={`text-[0.9rem] xl:text-[1.1vw]`}>{item?.label}</h1>
            </Link>
          ))}
        </div>
        <div className="flex gap-4">
          <span
            className="cursor-pointer font-bold"
            onClick={() => setLanguageDropdown(!languageDropdown)}
          >
            {currentLanguage}
          </span>
          <div className="absolute z-10 top-full right-[5%]">
            {languageDropdown && (
              <ul className="absolute top-full right-0 w-32 bg-white shadow-lg border rounded-lg text-gray-800">
                {languages?.map((lang) => (
                  <li
                    key={lang?.code}
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                    onClick={() => handleLanguageChange(lang?.code)}
                  >
                    {lang?.label}
                  </li>
                ))}
              </ul>
            )}
          </div>
          {isVisible ? (
            <RxCross1
              size={24}
              className="text-xl cursor-pointer"
              onClick={() => setIsVisible(false)}
            />
          ) : (
            <SlMenu
              size={24}
              className="text-xl cursor-pointer"
              onClick={() => setIsVisible(true)}
            />
          )}
          {/* Dropdown Menu */}
          {isVisible && (
            <div className="absolute z-10 right-[5%] top-full w-48 bg-white flex">
              <ul className="right-0  w-48 text-gray-600">
                {activeSession?.access_token ? (
                  menuData?.map((item) => (
                    <li
                      key={item?.id}
                      className="border-b-2 border-gray-600 p-3 text-center hover:bg-gray-100 cursor-pointer"
                      onClick={() =>
                        item.label === "Logout"
                          ? handleLogout()
                          : handleNavigation(item?.path)
                      }
                    >
                      {item?.label}
                    </li>
                  ))
                ) : (
                  <li
                    className="border-b-2 border-gray-600 p-3 text-center hover:bg-gray-100 cursor-pointer"
                    onClick={handleRedirectToLogin}
                  >
                    Login
                  </li>
                )}
                <Link
                  href="/vendor/dashboard"
                  className="border-b-2 border-gray-600 p-3 text-center hover:bg-gray-100 cursor-pointer flex justify-center lg:hidden"
                >
                  Supplier
                </Link>
                <Link
                  href="/customer/dashboard"
                  className="border-b-2 border-gray-600 p-3 text-center hover:bg-gray-100 cursor-pointer flex justify-center lg:hidden"
                >
                  Customer
                </Link>
                <Link
                  href="/my-cart"
                  className="border-b-2 border-gray-600 p-3 text-center hover:bg-gray-100 cursor-pointer flex justify-center lg:hidden"
                >
                  My Cart
                </Link>
              </ul>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
