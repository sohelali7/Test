"use client";

import { Button, HeadingTitle } from "@/components";
import { useState } from "react";
import { servicesData } from "@/constants";

/**
 * CleanServices Component
 *
 * This component renders a list of cleaning services, allowing users to select one.
 * It also includes a heading and a "Next" button for navigation.
 */
export function CleanServices() {
  // State to track the selected service
  const [selectedService, setSelectedService] = useState<string | null>(null);

  return (
    <div className="flex flex-col items-center justify-center px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      {/* Heading Section */}
      <div className="flex justify-center items-center">
        <HeadingTitle
          title="Legal -"
          subtitle="Cleaning Services"
          products={false}
        />
      </div>

      {/* Services List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-3xl 2xl:max-w-[50vw] 2xl:h-[30rem]">
        {servicesData.map((service, index) => (
          <div
            key={index}
            onClick={() => setSelectedService(service)}
            className={`w-full p-4 2xl:p-[1rem] border-2 border-lightGray rounded-lg text-center mb-4 2xl:mb-[1vw] text-[1.2rem] 2xl:text-[1.2vw] flex items-center justify-center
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

      {/* Next Button */}
      <Button
        variant="teal"
        title="Next"
        widthClass="w-[8rem] md:w-[12rem] 2xl:w-[15vw]"
        heightClass="h-[3rem] 2xl:h-[3.5vw] md:h-[3.5rem]"
      />
    </div>
  );
}
