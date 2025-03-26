"use client";

import Image from "next/image";
import { useState } from "react";
import { services } from "@/constants/property-maintenance";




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

  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      <h2 className="text-center text-2xl font-semibold mb-6">
        Property Maintenance
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {services.map((service, index) => (
          <div
            key={index}
            className={`relative cursor-pointer rounded-lg border-2 p-2 transition-all ${
              selected === service.name
                ? "border-purple-500 shadow-lg"
                : "border-gray-200"
            }`}
            onClick={() => setSelected(service.name)}
          >
            <Image
              src={service.image}
              alt={service.name}
              width={100}
              height={300}
              className="w-full h-32 object-cover rounded-md"
            />
            <p className="text-center mt-2 font-medium">{service.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
