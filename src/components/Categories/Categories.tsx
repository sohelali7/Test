"use client";
import { categories } from "@/constants";
import { SmallChevronDownIcon } from "@/features/icons";
import React from "react";




export function Categories() {
  return (
    <>
      <nav className="bg-customLightPurple px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[1vw]">
        {/* Desktop Navigation */}
        <div className="hidden lg:flex justify-around gap-6 py-2 text-white">
          {categories.map((category) => (
            <a
              key={category.name}
              //   href={category.href}
              className="text-[14px] sm:text-[16px] md:text-[18px] lg:text-[16px]  font-medium flex items-center"
            >
              {category.name}

              <SmallChevronDownIcon width={10} height={10} />
            </a>
          ))}
        </div>

        {/* Mobile Navigation */}
        <div className="lg:hidden bg-customLightPurple  text-white py-2 px-4">
          <select
            className="bg-customLightPurple  w-full p-2 rounded-md text-sm focus:outline-none "
            onChange={(e) => {
              if (e.target.value) {
                window.location.href = e.target.value;
              }
            }}
          >
            <option disabled selected>
              Select Category
            </option>
            {categories.map((category) => (
              <option key={category.name} value={category.href}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
      </nav>

 
    </>
  );
}
