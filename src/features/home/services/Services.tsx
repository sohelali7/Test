"use client";

import { HeadingTitle } from "@/components/heading-title/HeadingTitle";
import { services } from "@/constants";
import { useAllServicesQuery } from "@/services";

// import Image from "next/image";
// import { useRouter } from "next/navigation";
import { useState } from "react"

export function Services() {
   const [activeTab, setActiveTab] = useState("Account");
  // const route = useRouter();
  const { isError, isLoading, data } = useAllServicesQuery();

  const hasNoData = !data || data.length <= 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;
  console.log(shouldRenderFallback);

  

 

  // const handleServices = (id: string) => {
  //   route.push(`/cleaning-service?id=${id}`);
  // };

  return (
    <div className="bg-gray-100  px-4 sm:px-6 md:px-10 lg:px-12 xl:px-[6vw] py-4 lg:py-[2vw]">
      <div className="">
        <HeadingTitle
          title="Services -"
          subtitle="What Service You Want Book"
          products={false}
        />

        {/* {shouldRenderFallback ? null : ( */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
          {services.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <div
                        key={tab.name}
                        onClick={() => setActiveTab(tab.name)}
                        className={`flex flex-col items-center p-[1.3rem] xl:p-[2.5rem] 2xl:p-[3vw] rounded-2xl transition-all space-y-2 shadow-md ${
                          activeTab === tab.name
                            ? "border border-purple-500 bg-purple-50 text-purple-700"
                            : "bg-[#FBF9FC] text-black"
                        }`}
                      >
                        <div className="bg-white p-[1rem] 2xl:p-[2vw] shadow-lg rounded-md ">
                        <Icon 
                          customSize="text-2xl mb-1 w-[7rem] h-[5rem] 2xl:w-[11vw] 2xl:h-[6vw]"
                          stroke={activeTab === tab.name ? "purple" : "black"}
                        />
                        </div>
        
                        <span className="text-[1rem] 2xl:text-[1.5vw] md:text-nowrap ">
                          {tab.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
        {/* )} */}
      </div>
    </div>
  );
}