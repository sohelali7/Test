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
    <div className="main-hero-section flex flex-col md:flex-row items-center justify-between lg:flex sm:row px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[5vw]">
      {/* Text Content Section */}
      <div className=" w-max flex  flex-col items-center justify-center text-center gap-2">
        {/* Headline */}
        <h1 className="text-[1.5rem] xl:text-[4rem] lg:text-[3rem] md:text-[2.2rem] 2xl:text-[4vw]  text-white font-light ">
          FRESH DEALS
        </h1>
        <h1 className="text-[1.5rem] xl:text-[4rem] lg:text-[3rem] md:text-[2.2rem] 2xl:text-[4vw] text-white font-extrabold">
          FRESH{" "}
          <span className="bg-deepTeal text-skyBlue rounded px-2">
            SAVINGS!
          </span>
        </h1>
        <Button
          customeclass=""
          variant="purple"
          title="Buy Now"
          leftIcon={
            <UnionIcon customSize="w-4 h-4 2xl:w-[1.2vw] 2xl:h-[1.2vw]" />
          }
          onClick={handleMoreProduct}
        />
      </div>

      {/* Image Content Section */}
      <div className="relative mt-5 w-[50%] flex justify-center select-none">
        {/* Discount Badge */}
        <div className="absolute left-[12%] top-[2%] w-[25%]">
          <Image
            width={100}
            height={150}
            className="w-full h-full outline-none focus:outline-none active:outline-none [ -webkit-tap-highlight-color:transparent ]"
            src={ImageRegistry.fiftypercentoff}
            alt="image"
          />
        </div>

        {/* Product Display */}
        <div className="w-[80%] ">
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
