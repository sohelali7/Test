"use client";

import { useState } from "react";
// import Image from "next/image";
// import { ImageRegistry } from "@/constants";
// import { Button } from "@/components";
import { tabData } from "@/constants/product-tab-details";
// import { PriceIcon, ProductLeafIcon } from "@/features/icons";
import { IProductDetails } from "@/services";
import { Additional, Description, } from "./components";
// import { PriceTagIcon } from "@/features/icons";
/**
 * ProductTabDetails Component
 *
 * This component renders a tabbed interface for displaying product-related details,
 * including descriptions, additional information, and customer feedback. Additionally,
 * it includes a section for a product video thumbnail and promotional offers.
 *
 * Features:
 * - Three tabs: Descriptions, Additional Information, and Customer Feedback.
 * - Dynamic content switching based on the selected tab.
 * - A video section with an image placeholder and an interactive button.
 * - Promotional offer details.
 */

interface IProductCardProps {
  product: IProductDetails;
}

export function ProductTabDetails({ product }: IProductCardProps) {
  const [activeTab, setActiveTab] = useState(1);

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
        {/* <div>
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
        </div> */}
        {activeTab === 1 ? (
          <Description product={product!} />
        ) : activeTab === 2 ? (
          <Additional product={product!} />
        ) : 
        // activeTab === 3 ? (
        //   <Reviews />
        // )  : 
        null}
      </div>
      <div>
        {/* Video and Offers Section */}
        {/* <div className="grid grid-cols-1 gap-2 mt-[5vw]">
          <div className="relative">
            <div className="w-full h-full">
              <Image
                src={ImageRegistry.products}
                alt="Video Thumbnail"
                width={300}
                height={200}
                className="rounded-lg w-full h-full"
              />
            </div>
            <Button customeclass="" />
          </div>
          <div className="grid grid-cols-1">
            <div className="border rounded-lg flex items-start flex-col xl:flex-row py-4 gap-3 pl-2">
              <div className="flex flex-row justify-center items-center ">
                <PriceIcon customSize="w-[3rem] h-[3rem] 2xl:w-[4vw] 2xl:h-[3vw]" />
                <div className="flex flex-col justify-center items-start pl-1">
                  <span className="text-[1rem] 2xl:text-[1.2vw] font-semibold">
                    64% Discount
                  </span>
                  <p className="text-priceColor text-[1rem] 2xl:text-[1.2vw] md:text-nowrap text-wrap">
                    Save your 64% money with us
                  </p>
                </div>
              </div>

              <div className="flex flex-row justify-center items-center">
                <ProductLeafIcon customSize="w-[2.5rem] h-[2.5rem] 2xl:w-[4vw] 2xl:h-[3vw]" />
                <div className="flex flex-col justify-center items-start pl-2">
                  <span className="text-[1rem] 2xl:text-[1.2vw] font-semibold">
                    100% Organic
                  </span>
                  <p className="text-priceColor text-[1rem] 2xl:text-[1.2vw] text-nowrap">
                    100% Organic Vegetables
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
}
