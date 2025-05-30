"use client";

import React from "react";
import { RxCross1 } from "react-icons/rx";
import { FilterIcon, ShoppingIcon } from "@/features";
import { Button } from "@/components";
import Image from "next/image";
import { discountData } from "@/constants";

/**
 * WishlistSidebar Component
 *
 * Displays a sidebar with category filters and a discount image section
 * for the Wishlist page. Includes a close button for mobile view.
 *
 * Props:
 * - setIsSidebarOpen: Function to toggle the sidebar visibility.
 */
const categoryList = [
  { id: "all", name: "All Products", count: 2000 },
  { id: "fruit", name: "Fresh Fruit", count: 54 },
  { id: "veg", name: "Vegetables", count: 150 },
  { id: "cooking", name: "Cooking", count: 54 },
  { id: "snacks", name: "Snacks", count: 47 },
  { id: "beverages", name: "Beverages", count: 43 },
  { id: "beauty", name: "Beauty & Health", count: 38 },
  { id: "bakery", name: "Bread & Bakery", count: 15 },
];
interface Props {
  setIsSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export function WishlistSidebar({ setIsSidebarOpen }: Props) {
  return (
    <div className="ml-4 lg:ml-8 2xl:ml-20 max-w-[300px] lg:max-w-[350px] 2xl:max-w-[420px] 2xl:text-[1.125vw]">
      {/* Header */}
      <div className="flex justify-between items-center mb-4 2xl:mb-[1vw]">
        <Button
          title="Filter"
          variant="purple"
          rightIcon={<FilterIcon />}
          widthClass="w-20 lg:w-24 2xl:w-32"
          heightClass="h-10 2xl:h-12"
          customeclass="rounded-xl 2xl:rounded-[1vw] text-sm 2xl:text-[0.875vw]"
          onClick={() => {}}
        />
        <RxCross1
          size={24}
          className="text-xl  flex lg:hidden cursor-pointer rounded-full 2xl:text-[1.25vw]"
          onClick={() => setIsSidebarOpen(false)}
        />
      </div>
      {/* Wishlist Products */}
      <div>
        <div className="flex justify-start items-end gap-4 mb-6 2xl:mb-[1.5vw] 2xl:gap-[1vw]">
          <h3 className="font-bold text-sm lg:text-base 2xl:text-[1vw] whitespace-nowrap">
            Wishlist Products
          </h3>
          <div className="rounded-full w-[2.5rem] lg:w-[3rem] 2xl:w-[4rem] h-[2.5rem] lg:h-[3rem] 2xl:h-[4rem] bg-skyBlue p-2 2xl:p-3">
            <ShoppingIcon customSize="w-[1.5rem] h-[1.5rem] lg:w-[2rem] lg:h-[2rem] 2xl:w-[2.5rem] 2xl:h-[2.5rem]" />
          </div>
        </div>
        <ul className="space-y-3 2xl:space-y-4">
          {categoryList.map((item) => (
            <li key={item.id} className="flex items-center">
              <input
                type="radio"
                name="category"
                className="w-4 h-4 2xl:w-5 2xl:h-5 accent-purple-600"
              />
              <label className="ms-2 2xl:ms-[0.5vw] text-sm lg:text-base 2xl:text-lg text-black font-medium">
                {item.name}{" "}
                <span className="text-gray-500 ">({item.count})</span>
              </label>
            </li>
          ))}
        </ul>
      </div>
      {/* Discount Image Section */}
      <div className="my-6 2xl:my-[1.5vw] w-[180px] md:w-[200px] lg:w-[220px] 2xl:w-[260px] h-[260px] lg:h-[280px] 2xl:h-[320px]">
        {discountData.map((item, index) => (
          <div key={index} className="mt-4">
            <Image
              src={item.imageSrc}
              alt="Fresh Vegetables"
              className="rounded-lg 2xl:rounded-[0.5vw] w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
