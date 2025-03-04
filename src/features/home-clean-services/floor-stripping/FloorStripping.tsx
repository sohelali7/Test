'use client'

import { Button } from "@/components";
import { ImageRegistry, tabData } from "@/constants";
import Image from "next/image";
// import Image from "next/image";
import { useState } from "react";

export function FloorStripping(){
    
const [activeTab, setActiveTab] = useState("description");

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-[2rem]">
      <div>
        {/* Tab Buttons */}
        <div className="flex border-b mb-4 space-x-5 flex-col md:flex-row items-center">
          {tabData.map((tab) => (
            <div
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-2  text-[1.2rem] 2xl:text-[1.3vw] cursor-pointer ${
                activeTab === tab.id
                  ? "border-b-2 border-purple-500 text-purple-700 font-semibold "
                  : "text-priceColor "
              }`}
            >
              {tab.title}
            </div>
          ))}
        </div>

        {/* Tab Content */}
        <div>
          {tabData.map(
            (tab) =>
              activeTab === tab.id && (
                <div
                  key={tab.id}
                  className="text-gray-700 text-[1.2rem] 2xl:text-[1.5vw]"
                >
                  <p>{tab.content()}</p>
                </div>
              )
          )}
        </div>
      </div>
      <div>
        {/* Video and Offers Section */}
        <div className="grid grid-cols-1 gap-2 mt-[5vw]">
          <div className="relative">
            <div className="w-full h-full">
              <Image
                src={ImageRegistry.floorcleanimg}
                alt="Video Thumbnail"
                width={300}
                height={200}
                className="rounded-lg w-full h-full"
              />
            </div>
            <Button customeclass=""  />
          </div>
          <div className="grid grid-cols-1 md:m-5">
            <div className="border rounded-lg flex items-center p-4 gap-8 flex-col md:flex-row">
              <div>
                <span className="text-[1.2rem] 2xl:text-[1.2vw] font-semibold">
                  Affordable Pricing
                </span>
                <p className="text-priceColor text-[1.2rem] 2xl:text-[1.2vw]">
                  Rates with no hidden costs.
                </p>
              </div>
              <div>
                <span className="text-[1.2rem] 2xl:text-[1.2vw] font-semibold">
                  100%
                </span>
                <p className="text-priceColor text-[1.2rem] 2xl:text-[1.2vw]">
                  Eco-Friendly Solutions
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}