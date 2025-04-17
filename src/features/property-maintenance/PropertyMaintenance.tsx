"use client";

import Image from "next/image";
import { useState } from "react";
import { services } from "@/constants/property-maintenance";
import { useSearchParams } from "next/navigation";
import { useFetchServiceDetailsQuery } from "@/services";

/**
 * PropertyMaintenance Component
 *
 * This component displays a list of services offered by the company related to property maintenance.
 * It allows users to select a specific service, storing the selected option in the component state.
 *
 * @returns {JSX.Element} A React functional component rendering the list of property maintenance services.
 */
export  function PropertyMaintenance() {
  const [selected, setSelected] = useState<string | null>(null);
  const paramId = useSearchParams().get("id") as string
  const {data} = useFetchServiceDetailsQuery(paramId)
  console.log("data::",data)
  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      <h2 className="text-center text-[1rem] 2xl:text-[1.2vw] font-semibold mb-6">
        Property Maintenance
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {services?.map((service, index) => (
          <div
            key={index}
            className={`relative cursor-pointer rounded-lg border-2 p-8 transition-all bg-[#fbfbfb] ${
              selected === service.name
                ? "border-purple-500 shadow-lg"
                : "border-gray-200"
            }`}
            onClick={() => setSelected(service.name)}
          >
            <Image
              src={service?.image}
              alt={service.name}
              width={100}
              height={100}
              className="w-[17rem] h-[15rem] 2xl:w-[17vw] 2xl:h-[15vw] 2xl:m-[0.5vw] m-0 object-cover rounded-lg bg-slate-600 "
            />
            <p className="text-center text-[1rem] 2xl:text-[1vw] mt-2 font-medium">{service.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
