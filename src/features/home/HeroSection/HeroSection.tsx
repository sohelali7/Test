import { Button } from "@/components";
import { UnionIcon } from "@/features/icons";
import Image from "next/image";
import React from "react";
import { ImageRegistry } from "@/constants";
export function HeroSection() {
  return (
    <div className="main-hero-section flex flex-col md:flex-row items-center justify-between lg:flex sm:row px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[5vw]">
      <div className="flex flex-col items-center justify-center text-center gap-2">
        <h1 className="text-[40px] leading-[48px] sm:text-[50px] sm:leading-[60px] md:text-[60px] md:leading-[72px] lg:text-[70px] lg:leading-[84.72px] text-white">FRESH DEALS,</h1>
        <h1 className="text-[40px] leading-[48px] sm:text-[50px] sm:leading-[60px] md:text-[60px] md:leading-[72px] lg:text-[70px] lg:leading-[84.72px] text-white font-bold">
          FRESH <span className="bg-neutral-950 text-skybluecolor rounded">SAVINGS!</span>
        </h1>
        <p className="text-[30px] leading-[36.31px] text-white">Get Up to 50% Off on Groceries Today!</p>
        <Button variant="purple" title="Buy Now" leftIcon={<UnionIcon />}  widthClass="w-40"
        heightClass="h-12"/>
      </div>
      <div className="relative">
      <Image
      className="absolute"
          width={100}
          height={150}
        //   className="w-[500px]"
          src={ImageRegistry.fiftypercentoff}
          alt="image"
        />
        <Image
          width={360}
          height={360}
        //   className="w-[500px]"
          src={ImageRegistry.vegatablesBucket}
          alt="image"
        />
      </div>
    </div>
  );
}
