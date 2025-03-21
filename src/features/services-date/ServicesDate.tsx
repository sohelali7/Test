"use client";
import { Button } from "@/components";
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
 * @returns {JSX.Element} The rendered ServicesDate component.
 */
export function ServicesDate() {
  // State for selected bedroom
  const [selectedBedroom, setSelectedBedroom] = useState<string | number>(
    "Studio"
  );

  // State for selected bathroom
  const [selectedBathroom, setSelectedBathroom] = useState<number>(1);

  // State for service count
  const [serviceCount, setServiceCount] = useState<number>(0);

  // State for service input text
  const [serviceText, setServiceText] = useState<string>("");

  /**
   * Increases the service count.
   */
  const handlePlus = () => setServiceCount(serviceCount + 1);

  /**
   * Decreases the service count but prevents it from going below 0.
   */
  const handleMinus = () =>
    setServiceCount(serviceCount > 0 ? serviceCount - 1 : 0);

  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      <div className="flex flex-col items-center gap-5 ">
        <h1 className="text-center text-[#0B0C36] text-2xl font-bold">
          Customize Your Requirements
        </h1>

        <div className="w-[35rem] 2xl:w-[35vw] h-[25rem] 2xl:h-[25vw] rounded-xl bg-white p-5 ">
          {/* Bedroom Selection */}
          <div className="w-full flex flex-col justify-center items-center ">
            <p className="py-[1rem]">Number Of Bedrooms</p>
            <div className="flex items-center gap-1 mb-5">
              {["Studio", 1, 2, 3, 4, 5].map((room) => (
                <div
                  key={room.toString()}
                  className={`py-2 w-[4rem] flex justify-center items-center border rounded-md cursor-pointer ${
                    selectedBedroom === room
                      ? "bg-[#1DC5C4] text-white"
                      : "border-gray-300"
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
                  className={`py-2 w-[4rem] flex justify-center items-center border rounded-md cursor-pointer ${
                    selectedBathroom === bath
                      ? "bg-[#1DC5C4] text-white"
                      : "border-gray-300"
                  }`}
                  onClick={() => setSelectedBathroom(bath)}
                >
                  {bath}
                </div>
              ))}
            </div>
          </div>

          {/* Service Input and Counter */}
            <p className="py-[1rem]">Service</p>
          <div className="flex  gap-3">
            <div className="flex-1 items-center">
              <input
                type="text"
                placeholder="Add Service"
                value={serviceText}
                onChange={(e) => setServiceText(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md"
              />
            </div>
            <div className="flex gap-2">
              <button
                className="w-10 h-10 rounded-md bg-[#1DC5C4] text-white font-bold"
                onClick={handlePlus}
              >
                +
              </button>
              <button
                className="w-10 h-10 rounded-md bg-[#1DC5C4] text-white font-bold"
                onClick={handleMinus}
              >
                -
              </button>
            </div>
          </div>
        </div>

        {/* Next Button */}
        <Button
          customeclass=""
          variant="teal"
          title="Next"
          widthClass="w-[10rem]"
        />
      </div>
    </div>
  );
}
