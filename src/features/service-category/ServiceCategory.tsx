"use client";

import { HeadingTitle } from "@/components/heading-title/HeadingTitle";
import { useAllServicesQuery, useAuthStore, useServiceStore } from "@/services";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { CSSProperties, FC, useEffect, useState } from "react";
import { toast } from "react-toastify";

// Define a type for the service data
interface Service {
  id: string;
  serviceName: string;
  imageUrl: string;
  subCategory: boolean;
}

// Reusable ServiceTab component
const ServiceTab: FC<{
  tab: Service;
  isActive: boolean;
  onClick: () => void;
}> = ({ tab, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-center p-[1.3rem] md:p-[2.5rem] rounded-2xl transition-all space-y-2 shadow-md ${
      isActive
        ? "border 2xl:border bg-cardGray text-customLightPurple"
        : "bg-[#FBF9FC] text-black"
    }`}
  >
    <div className="bg-white lgp-[1rem] 2xl:p-[1vw] shadow-lg 2xl:rounded-[0.375vw] rounded-md">
      <Image
        src={`/icons/${tab.imageUrl}`}
        alt={tab.serviceName}
        width={100}
        height={100}
        className="w-[7rem] h-[5rem] 2xl:w-[10.5vw] 2xl:h-[5vw]"
      />
    </div>
    <span className="text-[1em] 2xl:text-[2vw] text-center">
      {tab.serviceName}
    </span>
  </button>
);

// Data fetching and state management component
const useServiceData = () => {
  const { activeSession } = useAuthStore();
  const [activeTab, setActiveTab] = useState("");
  const route = useRouter();
  const { addItem } = useServiceStore();
  const { isError, isLoading, data } = useAllServicesQuery();

  useEffect(() => {
    if (data && data.length > 0) {
      setActiveTab(data[0].serviceName);
    }
  }, [data]);

  const handleNavigate = (id: string, subCategory: boolean) => {
    if (!activeSession) {
      toast.warning("Please log in to add service to your cart.");
      route.push("/sign-in/user");
    } else {
      if (subCategory) {
        addItem({ addServiceId: id });
        route.push(`/property-maintenances?id=${id}`);
      } else {
        route.push(`/cleaning-service?id=${id}`);
      }
    }
  };

  return {
    isLoading,
    isError,
    data,
    activeTab,
    setActiveTab,
    handleNavigate,
  };
};

// Main component for rendering
const RenderData: FC<{
  data: Service[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
  handleNavigate: (id: string, subCategory: boolean) => void;
}> = ({ data, activeTab, setActiveTab, handleNavigate }) => (
  <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
    {data.map((tab) => (
      <ServiceTab
        key={tab.id}
        tab={tab}
        isActive={activeTab === tab.serviceName}
        onClick={() => {
          setActiveTab(tab.serviceName);
          handleNavigate(tab.id, tab.subCategory);
        }}
      />
    ))}
  </div>
);

export function ServiceCategory() {
  const {
    isLoading,
    isError,
    data,
    activeTab,
    setActiveTab,
    handleNavigate,
  } = useServiceData();

  const hasNoData = !data || data.length === 0;

  if (isLoading || isError || hasNoData) {
    return (
      <p className="text-center py-10">
        {isLoading ? "Loading data..." : "No data available."}
      </p>
    );
  }

  return (
    <div className="bg-gray-100 px-4 sm:px-6 md:px-10 lg:px-12 xl:px-[6vw] py-4 lg:py-[2vw]">
      <div>
        <HeadingTitle title="Services" subtitle="Category" products={false} />
        <RenderData
          data={data}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          handleNavigate={handleNavigate}
        />
      </div>
    </div>
  );
}
