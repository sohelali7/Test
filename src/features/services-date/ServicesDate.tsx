"use client";
import { Button } from "@/components";
import { useServiceStore } from "@/services";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function ServicesDate() {
  const { addItem } = useServiceStore();

  const router = useRouter();
  const [selectedBedroom, setSelectedBedroom] = useState<string | number>(
    "Studio"
  );
  const [selectedBathroom, setSelectedBathroom] = useState<number>(1);

  const handlenavigate = () => {
    const bedroomValue = Number(selectedBedroom);
    const bathroomValue = Number(selectedBathroom);
    const query = `?bedroom=${selectedBedroom}&bathroom=${selectedBathroom}`;
    router.push(`/service-time${query}`);
    addItem({
      numberOfBedrooms: bedroomValue,
      numberOfBathrooms: bathroomValue,
    });
  };

  return (
    <div className="px-4 2xl:px-[1vw] 2xl:py-[2vw] md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      <div className="flex flex-col items-center gap-5 2xl:gap-[1.25vw] ">
        <h1 className="text-center text-navy text-2xl 2xl:text-[1.5vw] font-bold">
          Customize Your Requirements
        </h1>

        <div className="w-[35rem] 2xl:w-[35vw] h-[17rem] 2xl:h-[17vw] rounded-xl bg-white p-6 2xl:p-[1.5vw] ">
          {/* Bedroom Selection */}
          <div className="w-full flex flex-col justify-center items-center ">
            <p className="py-[1rem] 2xl:text-[1vw] 2xl:py-[1vw]">Number Of Bedrooms</p>
            <div className="flex items-center 2xl:text-[1vw] gap-1 2xl:gap-[0.25vw] 2xl:mb-[1.25vw] mb-5">
              {["Studio", 1, 2, 3, 4, 5].map((room) => (
                <div
                  key={room.toString()}
                  className={`py-2 px-3 w-[4rem] 2xl:py-[0.5vw] 2xl:px-[0.75vw] 2xl:w-[4vw] flex justify-center items-center border 2xl:border-2 rounded-md 2xl:rounded-[0.375vw] cursor-pointer ${selectedBedroom === room
                      ? "border-customLightPurple text-customLightPurple"
                      : "border-lightMistGray text-black"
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
            <p className="py-[1rem] 2xl:py-[1vw] 2xl:text-[1vw]">Number Of Bathrooms</p>
            <div className="flex items-center 2xl:text-[1vw] 2xl:gap-[0.25vw] 2xl:mb-[1.25vw] gap-2 mb-5">
              {[1, 2, 3, 4, 5].map((bath) => (
                <div
                  key={bath.toString()}
                  className={`py-2 px-3 w-[4rem] 2xl:py-[0.5vw] 2xl:px-[0.75vw] 2xl:w-[4vw] flex justify-center items-center border 2xl:border-2 rounded-md 2xl:rounded-[0.375vw] cursor-pointer ${selectedBathroom === bath
                      ? "border-customLightPurple text-customLightPurple"
                      : "border-lightMistGray text-black"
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
          widthClass="w-[13rem] 2xl:w-[13vw]"
          onClick={handlenavigate}
        />
      </div>
    </div>
  );
}
