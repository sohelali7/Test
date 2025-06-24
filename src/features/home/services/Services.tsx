"use client";

import { HeadingTitle } from "@/components/heading-title/HeadingTitle";
// import { services } from "@/constants";
import { useAllServicesQuery, useServiceStore } from "@/services";
import Image from "next/image";

// import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function Services() {
  const [activeTab, setActiveTab] = useState("Account");
  const route = useRouter();
  const { isError, isLoading, data } = useAllServicesQuery();
  const { addItem } = useServiceStore();
  const hasNoData = !data || data.length <= 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;
  if (shouldRenderFallback) {
    return <p className="text-center py-10">Loading or no data available...</p>;
  }

  const handleServices = () => {
    route.push(`/category`);
    // route.push(`/cleaning-service?id=${id}`);
  };

  // const handleNavigate = (tab) => {
  //   setActiveTab(tab?.serviceName);
  //   if (tab?.subCategory) {
  //     addItem({ addServiceId: tab?.id });
  //     route.push(`/property-maintenances?id=${tab?.id}`);
  //   } else {
  //     route.push(`/cleaning-service?id=${tab?.id}`);
  //   }
  // };
  return (
    <div className="bg-white  px-4 sm:px-6 md:px-10 lg:px-12 xl:px-[6vw] py-4 lg:py-[2vw]">
      <div className="">
        <HeadingTitle
          title="Services -"
          subtitle="What Service You Want Book"
          products={true}
          onClick={handleServices}
        />

        {/* {shouldRenderFallback ? null : ( */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
          {data.map((tab) => {
            return (
              <div
                key={tab.id}
                // onClick={() => handleNavigate(tab)}
                onClick={() => setActiveTab(tab.serviceName)}
                className={`flex flex-col items-center p-[1.3rem] xl:p-[2.5rem] 2xl:p-[3vw] rounded-2xl transition-all space-y-2 shadow-md ${
                  activeTab === tab.serviceName
                    ? "border border-purple-500 bg-purple-50"
                    : "bg-[#FBF9FC]"
                } text-black`} // text color always black
              >
                <div className="bg-white p-[1rem] 2xl:p-[2vw] shadow-lg rounded-md">
                  <Image
                    src={tab.imageUrl}
                    alt={tab.serviceName}
                    width={112} // equivalent to 7rem
                    height={80} // equivalent to 5rem
                    className="transition-colors duration-300 text-2xl mb-1 w-[7rem] h-[5rem] 2xl:w-[11vw] 2xl:h-[6vw]"
                  />

                  {/* <Icon
                    customSize="text-2xl mb-1 w-[7rem] h-[5rem] 2xl:w-[11vw] 2xl:h-[6vw]"
                    stroke={activeTab === tab.name ? "purple" : "black"}
                    fill={activeTab === tab.name ? "purple" : "black"} // add this for filled icons
                    className="transition-colors duration-300"
                  /> */}
                </div>
                <div>
                  <p className="text-1rem 2xl:text-[1vw]">{tab.serviceName}</p>
                </div>
              </div>
            );
          })}
        </div>
        {/* )} */}
      </div>
    </div>
  );
}
