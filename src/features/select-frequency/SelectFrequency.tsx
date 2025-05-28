"use client";

import { Button, InputField } from "@/components";
import { useState } from "react";
import { frequencies } from "@/constants/select-frequently";
import { useRouter } from "next/navigation";

/**
 * SelectFrequency Component
 *
 * This component allows users to select a frequency option, with "Onetime" set as the default.
 * The selected option is managed using React state.
 *
 * @returns {JSX.Element} A React functional component for selecting a frequency.
 */

export function SelectFrequency() {
  const router = useRouter();
  const [selected, setSelected] = useState("Onetime");
  const handleNavigate = () => {
    router.push("/shopping-cart");
  };
  return (
    <div className=" bg-white px-4 md:px-10 xl:px-[4vw] py-2 lg:py-[2vw] 2xl:">
      <div className="w-full flex flex-col items-center justify-center 2xl:gap-[1.5vw]">
        <h2 className="text-[1.2rem] 2xl:text-[1.2vw] font-bold text-center mb-4">
          Select Frequency
        </h2>

        <div className="flex flex-col items-center space-y-2">
          <p className="text-[1rem] 2xl:text-[1vw] text-gray-600">Recurring</p>
          <div className="flex justify-center flex-col md:flex-row  gap-2">
            {frequencies.map((freq) => (
              <button
                key={freq.label}
                className={`px-4 2xl:px-[1.2vw] 2xl:p-[1vw] py-2 border rounded-lg text-[1rem] 2xl:text-[1vw] font-medium transition-all  ${
                  selected === freq.label
                    ? "border-purple-500 text-purple-500 bg-purple-100"
                    : "border-gray-300 text-gray-700 bg-white"
                }`}
                onClick={() => setSelected(freq.label)}
              >
                {freq.label}
              </button>
            ))}
          </div>
          <div className="text-[1rem] 2xl:[1.5vw] text-gray-500 ">
            {frequencies.map((freq) => (
              <p
                key={freq.label}
                className={selected === freq.label ? "block" : "hidden"}
              >
                {freq.discount}
              </p>
            ))}
          </div>
        </div>

        <div className="my-4 space-y-3 w-full md:w-[33rem] 2xl:w-[33vw] ">
          <div className="flex flex-col md:flex-row gap-3 ">
            <div className="w-full md:w-3/4 xl:w-3/4 2xl:w-[23vw]">
              <InputField
                type="text"
                name=""
                placeholder="Enter a Location"
                className="w-full p-2  border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-[1rem] 2xl:text-[1vw]"
              />
            </div>
            <div className="w-full md:w-1/4 xl:w-1/4 2xl:w-[10vw]  ">
              <InputField
                type="text"
                name=""
                placeholder="Zipcode"
                className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-[1rem] 2xl:text-[1vw]"
              />
            </div>
          </div>
          <textarea
            placeholder="Enter notes..."
            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-[1rem] 2xl:text-[1.2vw]"
          />
        </div>

        <Button
          title=" Next"
          customeclass=""
          variant="teal"
          widthClass="w-[20vw]"
          onClick={handleNavigate}
        />
      </div>
    </div>
  );
}
