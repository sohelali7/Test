"use client";

import { HeadingTitle } from "@/components/heading-title/HeadingTitle";
import { useAllServicesQuery, useAuthStore, useServiceStore } from "@/services";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";

export function ServiceCategory() {
  const { activeSession } = useAuthStore();
  const [activeTab, setActiveTab] = useState("Account");
  const route = useRouter();
  const { addItem } = useServiceStore();
  const { isError, isLoading, data } = useAllServicesQuery();

  const hasNoData = !data || data.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  if (shouldRenderFallback) {
    return <p className="text-center py-10">Loading data...</p>;
  }

  const handleNavigate = (id: string, subCategory: boolean) => {
    if (!activeSession) {
      toast.warning("Please log in to add service to your cart.");
      route.push("/sign-in/customer");
    } else {
      if (subCategory) {
        addItem({ addServiceId: id });
        route.push(`/property-maintenances?id=${id}`);
      } else {
        route.push(`/cleaning-service?id=${id}`);
      }
    }
  };

  return (
    <div className="bg-gray-100 px-4 2xl:p-[1vw] sm:px-[1.5vw] md:px-[2.5vw] lg:px-[3vw] xl:px-[6vw] py-4 2xl:py-[1vw] lg:py-[2vw]">
      <div>
        <HeadingTitle title="Services -" subtitle="Category" products={false} />

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8 2xl:gap-[1.5vw]">
          {data.map((tab) => (
            <div
              key={tab.id}
              onClick={() => setActiveTab(tab.serviceName)}
              className={`flex flex-col items-center   2xl:rounded-[1vw] rounded-2xl transition-all space-y-2 shadow-md cursor-pointer ${
                activeTab === tab.serviceName
                  ? "border 2xl:border border-customLightPurple bg-cardGray text-customLightPurple"
                  : "bg-[#FBF9FC] text-black"
              }`}
            >
              <div className="bg-white p-[1rem] 2xl:p-[1vw] shadow-lg 2xl:rounded-[0.375vw] rounded-md">
                <Image
                  src={`/icons/${tab.imageUrl}`}
                  onClick={() => handleNavigate(tab.id, tab.subCategory)}
                  alt={""}
                  width={100}
                  height={100}
                  className="w-[7rem] h-[5rem] 2xl:w-[10.5vw] 2xl:h-[5vw]"
                />
              </div>

              <span className="text-[4rem] 2xl:text-[2vw] text-center">
                {tab.serviceName}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
