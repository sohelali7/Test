import { Button } from "@/components";
import { UnionIcon } from "@/features/icons";
import Image from "next/image";
import React from "react";
import { ImageRegistry } from "@/constants";
export function HeroSection() {
  return (
    <div className="main-hero-section flex flex-col md:flex-row items-center justify-between lg:flex sm:row px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[5vw]">
      <div className="flex flex-col items-center justify-center text-center gap-2">
        <h1 className="text-[30px] leading-[30px] sm:text-[30px] sm:leading-[30px] md:text-[60px] md:leading-[72px] lg:text-[70px] lg:leading-[84.72px] text-white">FRESH DEALS,</h1>
        <h1 className="text-[30px] leading-[30px] sm:text-[30px] sm:leading-[30px] md:text-[60px] md:leading-[72px] lg:text-[70px] lg:leading-[84.72px] text-white font-bold">
          FRESH <span className="bg-neutral-950 text-skyBlue rounded px-2">SAVINGS!</span>
        </h1>
        <p className="text-[20px] sm:text-[30px] leading-[36.31px] text-white">Get Up to 50% Off on Groceries Today!</p>
        <Button variant="purple" title="Buy Now" leftIcon={<UnionIcon />}  widthClass="w-40"
        heightClass="h-12"/>
      </div>
      <div className="relative mt-5">
      <Image
   
          width={100}
          height={150}
          className="absolute md:w-[100px] md:h-[100px] w-[70px] h-[70px] object-cover"
          src={ImageRegistry.fiftypercentoff}
          alt="image"
        />
        <Image
          width={360}
          height={360}
          className="w-[200px] h-[200px] sm:w-[250px] sm:h-[250px] md:w-[400px] md:h-[400px] lg:w-[400px] lg:h-[400px]"
          src={ImageRegistry.vegatablesBucket}
          alt="image"
        />
      </div>
    </div>
  );
}
