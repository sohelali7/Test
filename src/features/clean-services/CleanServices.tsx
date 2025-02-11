'use client'

import { Button, HeadingTitle } from "@/components";
import { useState } from "react";

const services = [
  "Residential Cleaning Services",
  "Commercial Cleaning Services",
  "Specialized Cleaning Services",
  "Seasonal and Event Cleaning",
  "Vehicle and Equipment Cleaning",
  "Add-On Services",
];

export function CleanServices() {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  return (
    <div className="flex flex-col items-center justify-center px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      <div className="flex justify-center items-center">
        <HeadingTitle
          title="Legal -"
          subtitle="Cleaning Services"
          products={false}
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-3xl">
        {services.map((service, index) => (
          <div
            key={index}
            onClick={() => setSelectedService(service)}
            className={`w-full p-4 border-2 border-lightGray rounded-lg text-center mb-4
            ${
              selectedService === service
                ? "border-purple-500 text-purple-500"
                : "border-gray-400 text-gray-200"
            }`}
          >
            {service}
          </div>
        ))}
      </div>
        <Button variant="teal" title="Next" widthClass="w-[15%] " />
      </div>
  );
}