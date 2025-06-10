"use client";
import { Button, CommonHero, HeadingTitle } from "@/components";
import { ImageRegistry } from "@/constants";
import Image from "next/image";
import React from "react";

export function Sellers() {
  const breadcrumbs = [{ label: "For Sellers" }];
  return (
    <div>
      {" "}
      <CommonHero breadcrumbs={breadcrumbs} />
      <div className="px-4 md:px-10 xl:px-[6vw] py-[5vw]">
        
          <HeadingTitle
            title="For Sellers -"
            subtitle="Start Selling On Asrae Marketplace Today!"
            products={false}
          />
          <div className="flex flex-col items-center justify-center gap-4 2xl:gap-[1vw]">
          <div className="lg:w-[80%] w-full">
            <Image
              src={ImageRegistry.SmileyWoman}
              alt={"image"}
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="text-center italic text-[1rem] md:text-[1.2rem] 2xl:text-[1.6vw] font-medium">&quot;Reach Millions Of Buyers. Grow Your Business&quot;</h1>
          <Button customeclass=""
            variant="skyBlue"
            title="Sign Up as a Seller"
            widthClass="w-25"
            heightClass="h-10"
          />
        </div>
      </div>
    </div>
  );
}
