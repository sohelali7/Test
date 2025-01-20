"use client";
import { categories } from "@/constants";
import { SmallChevronDownIcon } from "@/features/icons";
import Link from "next/link";
import React from "react";

export function Categories() {
  return (
    <>
      <nav className="bg-customLightPurple px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[1vw] overflow-x-auto">
        <div className="min-w-[100px] flex justify-around gap-6 py-2 text-white">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={category.href}
              className="text-[14px] sm:text-[14px] md:text-[15px] lg:text-[16px]  font-medium flex items-center"
            >
              {category.name}

              <SmallChevronDownIcon width={10} height={10} />
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
