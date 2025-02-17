"use client";
import { HeadingTitle } from "@/components";
import { BenefitData } from "@/constants/benefit-data";
import React from "react";

export function BenefitSection() {
  return (
    <div className="bg-mediumGray px-4 md:px-10 xl:px-[6vw] py-[5vw]">
      <HeadingTitle
        title="Key Benefits Section -"
        subtitle="Why Sell On Asrae Marketplace?"
        products={false}
      />
      <div className="flex justify-around flex-wrap gap-[2vw]">
        {BenefitData?.map((data) => (
          <>
            <div key={data.id}  className="rounded-2xl bg-white flex flex-col gap-[0.5vw] lg:w-[31.7%] 2xl:p-[1.3vw] p-[1rem] w-full md:w-[48%]">
              <span>{data.icon}</span>
              <h3 className="xl:text-[1.4vw] text-[1.1rem] font-bold">{data.name}</h3>
              <p className="xl:text-[1.1vw] text-[1rem]">{data.description}</p>
            </div>
          </>
        ))}
      </div>
    </div>
  );
}
