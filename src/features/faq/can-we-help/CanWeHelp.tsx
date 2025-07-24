"use client";

import { HeadingTitle, InputField } from "@/components";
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
    <div className="flex justify-center w-full">
      <div className=" flex flex-col justify-center items-center ">
         <div className="flex justify-center items-center w-full text-[2.5rem] 2xl:text-[2.5vw] font-medium">
               <HeadingTitle title="Support -" subtitle="How can we help?" products={false} />
             </div>
        <div className="flex items-center justify-start border border-gray-300 rounded-md 2xl:rounded-[0.375vw] md:w-[50%] 2xl:w-[60%] w-full px-2 mb-8 2xl:px-[0.5vw] 2xl:mb-[2vw] ">
          <IoSearchOutline
            size={30}
            className="text-gray-500 2xl:w-[2vw] 2xl:h-[2vw] "
          />
          <InputField
            // icon={<IoSearchOutline />}
            type="search"
            name="ask me"
            placeholder="Ask A question"
            customClassName="border-none outline-none"
          />
        </div>
        {/* <div className="flex flex-col md:flex-row justify-center  items-center w-full gap-5 2xl:gap-[2vw]"> */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 2xl:gap-[1vw] bg-white">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <div
                key={tab.name}
                onClick={() => setActiveTab(tab.name)}
                className={`flex flex-col items-center p-[1.3rem] md:p-[2.5rem] rounded-2xl  2xl:rounded-[1vw] transition-all space-y-2 ${
                  activeTab === tab.name
                    ? "border border-cardViolet bg-mediumGray text-cardViolet"
                    : "bg-mediumGray text-black"
                }`}
              >
                <Icon
                  customSize="text-2xl mb-1 w-[7rem] h-[5rem] 2xl:w-[10.5vw] 2xl:h-[5vw]"
                  stroke={activeTab === tab.name ? "purple" : "black"}
                />

                <span className="text-[1rem] 2xl:text-[1.3vw] ">
                  {tab.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
