"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageRegistry } from "@/constants";
import { Button } from "@/components";
import { tabData } from "@/constants/product-tab-details";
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

export function ProductTabDetails() {
  const [activeTab, setActiveTab] = useState("description");

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-[2rem] 2xl:mt-[2vw]">
      <div>
        {/* Tab Buttons */}
        <div className="flex border-b mb-4 space-x-6">
          {tabData.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-2 ${
                activeTab === tab.id
                  ? "border-b-2 border-purple-500 text-purple-700 font-semibold"
                  : "text-gray-500"
              }`}
            >
              {tab.title}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div>
          {tabData.map(
            (tab) =>
              activeTab === tab.id && (
                <div key={tab.id} className="text-gray-700">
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
                src={ImageRegistry.products}
                alt="Video Thumbnail"
                width={300}
                height={200}
                className="rounded-lg w-full h-full"
              />
            </div>
            <Button />
          </div>
          <div className="grid grid-cols-1 m-5">
            <div className="border rounded-lg flex items-center p-4 space-x-4">
              <div>
                <span className="text-lg font-semibold">64% Discount</span>
                <p className="text-gray-500 text-sm">
                  Save your 64% money with us
                </p>
              </div>
              <div>
                <span className="text-sm font-semibold">100% Organic</span>
                <p className="text-gray-500 text-sm">100% Organic Vegetables</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
