"use client";
import { Button } from "@/components";
import { useRouter } from "next/navigation";
import { useState } from "react";

/**
 * `ServicesDate` Component
 *
 * This component allows users to customize their service requirements by selecting:
 * - Number of Bedrooms (Studio, 1-5)
 * - Number of Bathrooms (1-5)
 * - Adding a service with a count option
 *
 * It includes a counter for service selection and an input field for specifying the service.
 *
 */
export function ServicesDate() {
  const router = useRouter();

  // State for selected bedroom
  const [selectedBedroom, setSelectedBedroom] = useState<string | number>(
    "Studio"
  );
  // State for selected bathroom
  const [selectedBathroom, setSelectedBathroom] = useState<number>(1);

  // State for service input text
  const handlenavigate = () => {
    router.push("/service-time");
  };

  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      <div className="flex flex-col items-center gap-5 ">
        <h1 className="text-center text-[#0B0C36] text-2xl font-bold">
          Customize Your Requirements
        </h1>

        <div className="w-[35rem] 2xl:w-[35vw] h-[17rem] 2xl:h-[25vw] rounded-xl bg-white p-6 ">
          {/* Bedroom Selection */}
          <div className="w-full flex flex-col justify-center items-center ">
            <p className="py-[1rem]">Number Of Bedrooms</p>
            <div className="flex items-center gap-1 mb-5">
              {["Studio", 1, 2, 3, 4, 5].map((room) => (
                <div
                  key={room.toString()}
                  className={`py-2 px-3 w-[4rem] flex justify-center items-center border rounded-md cursor-pointer ${
                    selectedBedroom === room
                      ? "border-customLightPurple text-customLightPurple"
                      : "border-gray-300 text-black"
                  }`}
                  onClick={() => setSelectedBedroom(room)}
                >
                  {room}
                </div>
              ))}
            </div>
          </div>

          {/* Bathroom Selection */}
          <div className="flex flex-col justify-center items-center">
            <p className="py-[1rem]">Number Of Bathrooms</p>
            <div className="flex items-center gap-2 mb-5">
              {[1, 2, 3, 4, 5].map((bath) => (
                <div
                  key={bath.toString()}
                  className={`py-2 px-3 w-[4rem] flex justify-center items-center border rounded-md cursor-pointer ${
                    selectedBathroom === bath
                      ? "border-customLightPurple text-customLightPurple"
                      : "border-gray-300 text-black"
                  }`}
                  onClick={() => setSelectedBathroom(bath)}
                >
                  {bath}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Next Button */}
        <Button
          customeclass=""
          variant="teal"
          title="Next"
          widthClass="w-[10rem]"
          onClick={handlenavigate}
        />
      </div>
    </div>
  );
}
