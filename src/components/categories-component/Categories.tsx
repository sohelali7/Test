"use client";
import React, { useState } from "react";
import { categories } from "@/constants";
import { SmallChevronDownIcon } from "@/features/icons";

export function Categories() {

  //all state
  const [openDropdownId, setOpenDropdownId] = useState<number | null>(null);

  //toggle for open dropdown
  const toggleDropdown = (id: number) => {
    setOpenDropdownId(openDropdownId === id ? null : id);
  };

  return (
    <>
      <div className="bg-customLightPurple px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[1vw] overflow-x-auto  category-container ">
        <div className="flex justify-around gap-6 py-2 text-white ">
          {categories.map((category) => (
            <div key={category.id} className="relative">
              <button
                onClick={() => toggleDropdown(category.id)}
                className="text-[12px] sm:text-[14px] md:text-[15px] lg:text-[16px] font-medium flex items-center whitespace-nowrap max-w-[200px]"
              >
                <span >{category.name}</span>
                <SmallChevronDownIcon width={10} height={10} />
              </button>

              {/* {openDropdownId === category.id && category.subcategories && (
                <ul className="absolute top-full left-0 mt-2 bg-white text-black rounded-md shadow-md z-10 w-40">
                  {category.subcategories.map((subcategory) => (
                    <li
                      key={subcategory.id}
                      className="px-4 py-2 hover:bg-gray-200 cursor-pointer text-[14px]"
                      onClick={() =>
                        console.log(`Selected: ${subcategory.name}`)
                      }
                    >
                      {subcategory.name}
                    </li>
                  ))}
                </ul>
              )} */}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
