"use client";
import { HeadingTitle } from "@/components";
import { FeaturesAndToolsData, ImageRegistry } from "@/constants";
import { ArrowCircleIcon } from "@/features/icons";
import Image from "next/image";
import React from "react";

export function FeaturesAndTools() {
  return (
    <div className="bg-mediumGray px-4 md:px-10 xl:px-[6vw] py-[5vw]">
      <div className="flex lg:flex-row items-center flex-col-reverse justify-between lg:gap-12 gap-4  2xl:gap-[3vw]">
        <div className="lg:w-[50%] md:w-[70%] w-full">
          <Image
            src={ImageRegistry.Graph}
            alt="graph"
            className="w-full h-full"
          />
        </div>
        <div className="flex flex-col lg:items-start items-center  lg:w-[50%] w-full">
          <HeadingTitle
            title="Features And Tools Section -"
            subtitle="Tools To Boost Your Sales"
            products={false}
          />
     <div>
     {FeaturesAndToolsData?.map((data) => (
            <>
              <div key={data.id} className="flex  items-start gap-4 2xl:gap-[0.8vw]">
                <div className="mt-[6px]">
                  {" "}
                  <ArrowCircleIcon customSize="w-[1.1rem] 2xl:w-[1.5vw]" />
                </div>

                <div className="flex flex-col justify-around mb-4">
                  <h3 className="xl:text-[1.4vw] text-[1.1rem] font-bold">
                    {data.name}
                  </h3>
                  <p className="xl:text-[1.1vw] text-[1rem]">
                    {data.description}
                  </p>
                </div>
              </div>
            </>
          ))}
     </div>
        </div>
      </div>
    </div>
  );
}
