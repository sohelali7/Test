"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import AshraeLogo from "../../../public/images/home/asrae-logo.png";
import { DeliverTOIcon, SearchIcon, UnionIcon } from "@/features/icons";
import { Button } from "../button";
import { ChevronDownIcon } from "lucide-react";

import {
  useAllCategoryQuery,
  useAllProductSearchListingQuery,
  useAuthStore,
  useCartStore,
} from "@/services";

import { toast } from "react-toastify";
import { HeaderHeartIcon } from "@/features/icons/HeaderHeartIcon";
import { FaRegUser } from "react-icons/fa";

export function Header() {
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const [isLocationDropdownOpen, setIsLocationDropdownOpen] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState("All categories");
  const categoryRef = useRef<HTMLDivElement>(null);
  const locationRef = useRef<HTMLDivElement>(null);
  const authRef = useRef<HTMLDivElement>(null);

  /* Fetching categories */
  const { data: categoryData } = useAllCategoryQuery();

  const [searchInput, setSearchInput] = useState("");

  const { items } = useCartStore();
  const router = useRouter();
  const { activeSession, removeSession } = useAuthStore();

  const countries = [{ label: "Dubai", value: "Dubai" }];

  const [selected, setSelected] = useState(countries[0]);
  const [showOptions, setShowOptions] = useState(false);
  const handleNavigateHome = () => router.push("/");

  const handleWishlistClick = () => {
    if (activeSession?.user?.role === "user") {
      router.push("/wishlist");
    } else {
      toast.warning("Please log in.");
      router.push("/sign-in/user");
    }
  };

  const handleUserIconClick = () => {
    setShowOptions(!showOptions);
  };

  const handleOptionSelect = (value: string) => {
    if (value === "dashboard") {
      router.push("/customer/account");
    } else if (value === "logout") {
      removeSession();
      toast.success("Logged out successfully");
      router.push("/sign-in/user");
    } else if (value === "login") {
      router.push("/sign-in/user");
    }
    setShowOptions(false);
  };

  const handleNavigate = () => {
    if (items.length === 0) {
      toast.warning("Your cart is empty!");
      return;
    }
    router.push("/shopping-cart");
  };

  const toggleCategoryDropdown = () =>
    setIsCategoryDropdownOpen((prev) => !prev);
  const toggleCountryDropdown = () =>
    setIsLocationDropdownOpen((prev) => !prev);

  const handleCountrySelect = (country: { label: string; value: string }) => {
    setSelected(country);
    setIsLocationDropdownOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        categoryRef.current &&
        !categoryRef.current.contains(event.target as Node)
      ) {
        setIsCategoryDropdownOpen(false);
      }
      if (
        locationRef.current &&
        !locationRef.current.contains(event.target as Node)
      ) {
        setIsLocationDropdownOpen(false);
      }
      if (authRef.current && !authRef.current.contains(event.target as Node)) {
        setShowOptions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const { data: allProductFilter } =
    useAllProductSearchListingQuery(searchInput);

  const handleSearch = () => {
    router.push(`/product?category=${selectedCategory}`);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  useEffect(() => {
    if (allProductFilter) {
      console.log("Filtered Products:", allProductFilter);
    }
  }, [allProductFilter]);

  return (
    <div
      className="p-4 bg-customPurple relative lg:flex lg:justify-around
     gap-3 2xl:justify-between"
    >
      {/* Logo + Hamburger */}
      <div className="lg:flex sm:gap-5 gap-16 2xl:gap-[8vw]">
        <div className="flex justify-between items-center">
          <div
            className="w-[10rem] lg:w-[12vw] cursor-pointer active:scale-95 transition-transform duration-150 hover:opacity-80"
            onClick={handleNavigateHome}
          >
            <Image
              src={AshraeLogo}
              alt="carpet-market-logo"
              className="w-full h-full"
            />
          </div>

          {/* <div className="lg:hidden">
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </div> */}
        </div>

        {/* Deliver To Dropdown */}
        <div ref={locationRef} className="relative hidden lg:block ">
          <div
            className="flex mt-4 2xl:mt-5 items-center gap-2 bg-customPurple text-white px-2 lg:py-1 2xl:py-[0.3vw] border rounded-lg cursor-pointer 2xl:gap-[0.6vw]"
            onClick={toggleCountryDropdown}
          >
            <div className="h-6 w-6 2xl:h-[1.6vw] 2xl:w-[1.6vw]">
              <DeliverTOIcon customSize="h-full w-full" />
            </div>
            <div className="w-[5rem] 2xl:w-[5vw] ">
              <p className="text-[0.8rem] 2xl:text-[0.8vw] text-white">
                Deliver to
              </p>
              <p className="text-[0.8rem] 2xl:text-[0.8vw] font-semibold text-white whitespace-nowrap">
                {selected.label}
              </p>
            </div>
            <ChevronDownIcon size={24} className="ml-2" />
          </div>

          {isLocationDropdownOpen && (
            <ul className="absolute z-20 mt-1 w-full bg-white rounded-md shadow-lg max-h-60 overflow-auto ring-1 ring-black ring-opacity-5 focus:outline-none">
              {countries.map((country) => (
                <li
                  key={country.value}
                  onClick={() => handleCountrySelect(country)}
                  className="cursor-pointer px-4 py-2 text-[1rem] 2xl:text-[1vw] text-gray-700 hover:bg-gray-100"
                >
                  {country.label}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Category Dropdown + Search */}
        <div
          ref={categoryRef}
          className="lg:flex relative bg-white rounded-lg mt-4 w-full 2xl:w-full h-12 2xl:h-[3vw] hidden 2xl:text-[1vw] 2xl:mt-6"
        >
          <div className="p-1">
            <button
              onClick={toggleCategoryDropdown}
              className="whitespace-nowrap justify-between items-center rounded-lg py-2 px-4 text-[1rem] 2xl:text-[1vw]
               font-medium text-gray-900 bg-gray-100 border border-gray-300 
               hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600
               dark:text-white dark:border-gray-600 flex h-full w-[10rem] 2xl:w-[10vw]  "
            >
              {selectedCategory}
              <svg
                className="w-2.5 h-2.5 2xl:w-[1vw] 2xl:h-[1vw] ml-2"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 10 6"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M1 1l4 4 4-4"
                />
              </svg>
            </button>

            {isCategoryDropdownOpen && (
              <div className="absolute z-10 mt-1 bg-white rounded-lg shadow w-44 dark:bg-gray-700">
                <ul
                  className="py-2 h-[8rem] text-[1rem] 2xl:text-[1vw] text-gray-700 dark:text-gray-200 
               overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200"
                >
                  {categoryData?.map((item) => (
                    <li key={item.id}>
                      <button
                        onClick={() => {
                          setSelectedCategory(item.name);
                          setIsCategoryDropdownOpen(false);
                        }}
                        className="w-full px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 text-left"
                      >
                        {item.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="relative w-full mt-0">
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={handleKeyPress}
              onClick={handleSearch}
              className="block p-2.5 w-full lg:w-[15rem] xl:w-[25rem] 2xl:w-[28vw] text-gray-900 bg-white 
              rounded-e-xl border border-gray-300
               dark:bg-gray-700 dark:border-none
                dark:placeholder-gray-400 dark:text-white h-full focus:outline-none"
              placeholder="Search anything"
            />
            <button
              onClick={handleSearch}
              type="submit"
              className="absolute top-[0.4rem] right-[0.4rem] text-white bg-customLightPurple
               p-2 2xl:p-[0.6vw] rounded-lg hover:bg-purple-800"
            >
              <SearchIcon customSize="w-[1.2rem] 2xl:w-[1.2vw] h-[1.2rem] 2xl:h-[1.2vw]" />
              <span className="sr-only">Search</span>
            </button>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div
        ref={authRef}
        className="w-full px-4 lg:px-0 lg:w-auto absolute left-0 top-[5rem]
       lg:top-[0.7rem] pt-12 lg:pt-2 lg:bg-transparent lg:relative gap-3
        z-10 flex justify-end 2xl:mt-2"
      >
        <div
          className="flex justify-center cursor-pointer items-center p-[0.5rem]
           mb-8 2xl:mb-[2.1vw] border rounded-lg w-[2.5rem] h-[2.5rem] 2xl:w-[3vw] 2xl:h-[3vw] text-white font-medium "
          onClick={handleUserIconClick}
        >
          <FaRegUser className="w-[1.2rem] h-[1.5rem] sm:w-[2rem] sm:h-[2rem] xl:w-[2.2rem] xl:h-[2.2rem] 2xl:w-[2vw] 2xl:h-[2vw]" />
        </div>

        {showOptions && (
          <ul
            className="absolute z-20 mt-[2.5rem] right-[7rem] 
          md:w-[7rem] md:right-[7rem] 2xl:right-[7vw] 2xl:mt-[3.3vw]
           2xl:w-[7vw] bg-white rounded-md shadow-lg max-h-60 overflow-auto"
          >
            {activeSession?.user?.role === "user" ? (
              <>
                <li
                  onClick={() => handleOptionSelect("dashboard")}
                  className="cursor-pointer px-4 py-2 text-[1rem] 2xl:text-[1vw] text-gray-700 hover:bg-gray-100"
                >
                  Dashboard
                </li>
                <li
                  onClick={() => handleOptionSelect("logout")}
                  className="cursor-pointer px-4 py-2 text-[1rem] 2xl:text-[1vw] text-gray-700 hover:bg-gray-100"
                >
                  Logout
                </li>
              </>
            ) : (
              <li
                onClick={() => handleOptionSelect("login")}
                className="cursor-pointer px-4 py-2 text-[1rem] 2xl:text-[1vw] text-gray-700 hover:bg-gray-100"
              >
                Login
              </li>
            )}
          </ul>
        )}

        <Button
          variant="white-outline"
          leftIcon={<HeaderHeartIcon />}
          isIconOnly
          widthClass="w-10 2xl:w-[3vw]"
          heightClass="h-10 2xl:h-[3vw]"
          onClick={handleWishlistClick}
          customeclass="border border-white"
        />

        {items?.length > 0 && (
          <div
            className="absolute right-3 lg:right-0 bottom-[3.6rem] md:bottom-[3.6rem] lg:bottom-[3.7rem] xl:bottom-[3.5rem] 
            2xl:bottom-[4vw] w-6 h-6 2xl:text-[1.2vw] 2xl:p-[.9vw] flex items-center justify-center bg-teal-300 text-white rounded-full"
          >
            {items.length}
          </div>
        )}
        <Button
          variant="teal"
          title="Cart"
          leftIcon={<UnionIcon customSize="h-full w-full" />}
          widthClass="w-25"
          heightClass="h-10 2xl:h-[3vw] 2xl:p-3"
          onClick={handleNavigate}
          customeclass=""
        />
      </div>

      {/* Mobile Search Section */}
      <div className="relative w-full h-12 lg:hidden flex mt-24">
        <div>
          <button
            onClick={toggleCategoryDropdown}
            className="whitespace-nowrap items-center py-2 px-4 text-[1rem] 2xl:text-[1vw] font-medium text-gray-900 bg-gray-100 border border-gray-300 rounded-s-lg hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white dark:border-gray-600 flex h-full"
          >
            {selectedCategory}
            <svg
              className="w-2.5 h-2.5 ml-2"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 10 6"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M1 1l4 4 4-4"
              />
            </svg>
          </button>
          {isCategoryDropdownOpen && (
            <div className="absolute top-full left-0 z-10 mt-1 bg-white rounded-lg shadow w-44 dark:bg-gray-700">
              <ul className="py-2 text-sm text-gray-700 dark:text-gray-200">
                {categoryData?.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => {
                        setSelectedCategory(item.name);
                        setIsCategoryDropdownOpen(false);
                      }}
                      className="w-full px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 text-left"
                    >
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div className="relative w-full">
          <input
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={handleKeyPress}
            onClick={handleSearch}
            type="search"
            className="block p-2.5 w-full text-gray-900 bg-gray-50 rounded-e-lg border-none focus:outline-none focus:ring-0 dark:bg-gray-700 dark:placeholder-gray-400 dark:text-white h-full"
            placeholder="Search"
          />
          <button
            type="submit"
            className="absolute  top-1/2 -translate-y-1/2 right-[0.8rem] text-white bg-customLightPurple p-2 rounded-lg hover:bg-purple-800"
          >
            <SearchIcon customSize="w-[1.2rem] h-[1.2rem]" />
            <span className="sr-only">Search</span>
          </button>
        </div>
      </div>
    </div>
  );
}
