import React from 'react'
import Image from "next/image";
import { ImageRegistry } from '@/constants';


const OFFERCATEGORIES = [
  {
    image: ImageRegistry.hotdeals,
    title: "Hot Deals",
  },
  {
    image: ImageRegistry.giftcard,
    title: "New Arrivals",
  },
  {
    image: ImageRegistry.dailydeals,
    title: "Daily Deals",
  },
  {
    image: ImageRegistry.giftcard,
    title: "Gift Card",
  },
  {
    image: ImageRegistry.hotdeals,
    title: "25% Off",
  },
  {
    image: ImageRegistry.dailydeals,
    title: "10% Off",
  },
  {
    image: ImageRegistry.giftcard,
    title: "10% Off",
  },
];

export function OfferCategories() {

  
  return (
    <div className="flex justify-around items-center	  gap-6 bg-background px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
    {OFFERCATEGORIES.map((category, index) => (
      <div className="" key={index}>
        {category.image && (
          <div className="bg-circlepinc w-22 h-22 md:w-20 md:h-20 lg:w-22 lg:h-22 sm:w-20 sm:h-20 rounded-full overflow-hidden border-0 border-gray-300 flex items-center justify-center">
            <Image
            width={100}
            height={100}
              className="w-[3vw]  object-cover"
              src={category.image.src}
              alt={category.title}
            />
          </div>
        )}
        <h3 className="mt-2 text-center font-inter font-normal text-[18px] leading-[16px] md:text-[20px] md:leading-[20px] lg:text-[20px] lg:leading-[22px]">{category.title}</h3>
      </div>
    ))}
  </div>
  )
}
