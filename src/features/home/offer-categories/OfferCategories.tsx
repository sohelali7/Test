import React from "react";
import Image from "next/image";
import { OfferCategoriesData } from "@/constants";

export function OfferCategories() {
  return (
    <div className="overflow-x-auto offer-category-container ">
      <div className="flex justify-around items-center gap-6 bg-background px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
        {OfferCategoriesData?.map((category, index) => (
          <div className="flex gap-2 2xl:gap-[0.5vw] flex-col items-center  min-w-[100px]" key={index}>
            
              <div className={`bg-${category.bgColor} 2xl:w-[5vw] 2xl:h-[5vw]  md:w-[5rem] md:h-[5rem]  w-[4rem] h-[4rem] rounded-full border-0 border-gray-300 flex items-center justify-center`}>
                <Image
                  width={500}
                  height={500}
                  className={`w-full h-full ${category.className} `}
                  src={category.image.src}
                  alt={category.title}
                />
              </div>
            
            <h3 className="mt-2 font-inter font-normal text-center 2xl:text-[1.2vw] lg:text-[1.2rem] text-[0.9rem]	">
              {category.title}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
}
