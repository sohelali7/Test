import React from "react";
import Image from "next/image";
import { OfferCategoriesData } from "@/constants";

export function OfferCategories() {
  return (
    <div className="overflow-x-auto offer-category-container ">
      <div className="flex justify-around items-center gap-6 bg-background px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
        {OfferCategoriesData?.map((category, index) => (
          <div className="flex flex-col items-center  min-w-[100px]" key={index}>
            
              <div className={`bg-${category.bgColor}  md:w-[5rem] md:h-[5rem]  w-[4rem] h-[4rem] p-${category.className} rounded-full border-0 border-gray-300 flex items-center justify-center`}>
                <Image
                  width={500}
                  height={500}
                  className="object-cover"
                  src={category.image.src}
                  alt={category.title}
                />
              </div>
            
            <h3 className="mt-2 font-inter font-normal text-center text-[14px] leading-[16px] md:text-[15px] md:leading-[16px] lg:text-[20px] lg:leading-[22px]">
              {category.title}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
}
