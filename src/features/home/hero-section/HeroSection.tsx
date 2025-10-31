"use client";
import { Button } from "@/components";
import { UnionIcon } from "@/features/icons";
import Image from "next/image";
import React from "react";
import { ImageRegistry } from "@/constants";
import { useRouter } from "next/navigation";

export function HeroSection() {
  const router = useRouter();
  const handleMoreProduct = () => {
    router.push(`/product`);
  };
  return (
    <div className="main-hero-section flex flex-col md:flex-row items-center justify-between px-4 md:px-10 xl:px-[6vw] py-8 lg:py-[5vw]">
      {/* Text Content Section */}
      <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left gap-2">
        {/* Headline */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-white font-light">
          FRESH DEALS
        </h1>
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-white font-extrabold">
          FRESH{" "}
          <span className="bg-deepTeal text-skyBlue rounded px-2">
            SAVINGS!
          </span>
        </h1>
        <Button
          customeclass="mt-4"
          variant="purple"
          title="Buy Now"
          leftIcon={
            <UnionIcon customSize="w-4 h-4 2xl:w-[1.2vw] 2xl:h-[1.2vw]" />
          }
          onClick={handleMoreProduct}
        />
      </div>

      {/* Image Content Section */}
      <div className="relative mt-8 md:mt-0 w-full md:w-1/2 flex justify-center select-none">
        {/* Discount Badge */}
        <div className="absolute -top-4 -left-4 w-1/4 sm:w-1/5 md:w-1/4 lg:w-1/5 xl:w-1/6">
          <Image
            width={100}
            height={150}
            className="w-full h-full outline-none focus:outline-none active:outline-none [ -webkit-tap-highlight-color:transparent ]"
            src={ImageRegistry.fiftypercentoff}
            alt="image"
          />
        </div>

        {/* Product Display */}
        <div className="w-3/4 sm:w-2/3 md:w-4/5 lg:w-3/4 xl:w-2/3">
          <Image
            width={360}
            height={360}
            className="w-full h-full outline-none focus:outline-none active:outline-none [ -webkit-tap-highlight-color:transparent ]"
            src={ImageRegistry.vegatablesBucket}
            alt="image"
          />
        </div>
      </div>
    </div>
  );
}
