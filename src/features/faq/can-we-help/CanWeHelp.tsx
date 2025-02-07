"use client";

import { InputField } from "@/components";
import { useState } from "react";
import { IoSearchOutline } from "react-icons/io5";
import { tabs } from "@/constants/can-we-help";

/**
 * CanWeHelp Component
 *
 * This component provides a help center UI with a search input and category-based navigation.
 * Users can click on different tabs to filter help topics based on categories like Account, Shopping, Payment, etc.
 *
 * Features:
 * - Search input for user queries
 * - Clickable category tabs with icons
 * - Active state highlighting for selected tab
 */
export function CanWeHelp() {
  const [activeTab, setActiveTab] = useState("Account");

  return (
    <div className="flex justify-center mt-10 w-full">
      <div className="flex flex-col justify-center items-center">
        {/* Search Input */}
        <div className="flex items-center border border-gray-300 rounded-md md:w-[50%] w-full px-4 mb-8">
          <IoSearchOutline size={30} className="mr-2 text-gray-500" />
          <InputField
            name="ask me"
            type="text"
            placeholder="Ask A question"
            className="border-none outline-none mt-3"
          />
        </div>

        {/* Help Categories */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 bg-white">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <div
                key={tab.name}
                onClick={() => setActiveTab(tab.name)}
                className={`flex flex-col items-center p-[1.3rem] md:p-[2.5rem] rounded-2xl transition-all ${
                  activeTab === tab.name
                    ? "border border-purple-500 bg-purple-50 text-purple-700"
                    : "bg-[#FBF9FC] text-black"
                }`}
              >
                <Icon className="text-2xl mb-1 w-[6rem] h-[5rem] " />
                <span className="text-sm">{tab.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
