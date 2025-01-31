import { Button } from "@/components";
import { UnionIcon } from "@/features/icons";
import Image from "next/image";
import React from "react";
import { ImageRegistry } from "@/constants";



export function HeroSection() {
  return (
    <div className="main-hero-section flex flex-col md:flex-row items-center justify-between lg:flex sm:row px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[5vw]">
      {/* Text Content Section */}
      <div className="flex flex-col items-center justify-center text-center gap-2">
        {/* Headline */}
        <h1 className="text-[30px] 2xl:text-[4vw]  sm:text-[30px]  md:text-[40px]  lg:text-[70px]  text-white">
          FRESH DEALS,
        </h1>
        <h1 className="text-[30px]  2xl:text-[4vw]  sm:text-[30px]  md:text-[40px]  lg:text-[70px]  text-white font-bold">
          FRESH{" "}
          <span className="bg-neutral-950 text-skyBlue rounded px-2">
            SAVINGS!
          </span>
        </h1>
        <p className="text-[20px] lg:text-[30px] md:text=[20px] 2xl:text-[2vw] text-white">
          Get Up to 50% Off on Groceries Today!
        </p>
        <Button variant="purple" title="Buy Now" leftIcon={<UnionIcon />} />
      </div>
      {/* Image Content Section */}
      <div className="relative mt-5">
        {/* Discount Badge */}
        <Image
          width={100}
          height={150}
          className="absolute lg:w-[100px] lg:h-[100px] md:w-[80px] md:h-[80px] w-[70px] h-[70px] object-cover"
          src={ImageRegistry.fiftypercentoff}
          alt="image"
        />
        {/* Product Display */}
        <Image
          width={360}
          height={360}
          className="w-[200px] h-[200px] sm:w-[250px] sm:h-[250px] md:w-[350px] md:h-[320px] lg:w-[400px] lg:h-[400px]"
          src={ImageRegistry.vegatablesBucket}
          alt="image"
        />
      </div>
    </div>
  );
}
