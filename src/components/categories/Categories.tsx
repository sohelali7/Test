"use client";
import React, { useState } from "react";
import { categories } from "@/constants";
import { SmallChevronDownIcon } from "@/features/icons";

export function Categories() {
  // All state
  const [openDropdownId, setOpenDropdownId] = useState<number | null>(null);

  // Toggle for open dropdown
  const toggleDropdown = (id: number) => {
    setOpenDropdownId(openDropdownId === id ? null : id);
  };

  return (
    <div className="bg-customLightPurple px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[1vw] category-container relative">
      <div className="flex justify-around gap-6 py-2 text-white relative overflow-hidden">
        {categories.map((category) => (
          <div key={category.id} className="relative">
            <button
              onClick={() => toggleDropdown(category.id)}
              className="w-max 2xl:gap-[0.5vw] gap-2 lg:text-[1rem] 2xl:text-[1vw] text-[0.9rem] font-medium flex items-center"
            >
              <p>{category.name}</p>
              <SmallChevronDownIcon />
            </button>

            {openDropdownId === category.id && category.subcategories && (
              <ul
                className="absolute z-20 top-full left-0 mt-2 bg-white text-black               rounded-md 
                  shadow-xl w-[12rem] 2xl:w-[13vw] overflow-visible border border-gray-300"
              >
                {category.subcategories.map((subcategory) => (
                  <li
                    key={subcategory.id}
                    className="px-4 py-2 hover:bg-gray-200 cursor-pointer text-[1rem] 2xl:text-[1.2vw] text-nowrap"
                    onClick={() => console.log(`Selected: ${subcategory.name}`)}
                  >
                    {subcategory.name}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
