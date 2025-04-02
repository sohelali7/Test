"use client";

import { InputField } from "@/components";
import { useState } from "react";
import { frequencies } from "@/constants/select-frequently";



/**
 * SelectFrequency Component
 *
 * This component allows users to select a frequency option, with "Onetime" set as the default.
 * The selected option is managed using React state.
 *
 * @returns {JSX.Element} A React functional component for selecting a frequency.
 */

export function SelectFrequency() {
  const [selected, setSelected] = useState("Onetime");

  return (
    <div className="flex flex-col items-center justify-center px-4 md:px-10 xl:px-[4vw] py-2 lg:py-[2vw]">
      <div className="w-full max-w-md bg-white">
        <h2 className="text-[1.2rem] 2xl:text-[1.2vw] font-bold text-center mb-4">
          Select Frequency
        </h2>

        <div className="flex flex-col items-center space-y-2">
          <p className="text-[1rem] 2xl:text-[1vw] text-gray-600">Recurring</p>
          <div className="flex justify-center flex-col md:flex-row  gap-2">
            {frequencies.map((freq) => (
              <button
                key={freq.label}
                className={`px-4 2xl:p-[0.5vw] py-2  border rounded-lg text-[1rem] 2xl:text-[1vw] font-medium transition-all  ${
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
          <div className="text-xs text-gray-500">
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

        <div className="mt-4 space-y-3">
          <div className="flex  md:flex-row gap-3">
            <div className="w-[80rem]">
            <InputField
              type="text"
              name=""
              placeholder="Enter a Location"
              className="w-full p-2  border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-[1rem] 2xl:text-[1vw]"
            />
            </div>
            <div className="w-[20rem] hidden md:flex">
            <InputField
              type="text"
              name=""
              placeholder="Zipcode"
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-[1rem] 2xl:text-[1vw]"
            />
            </div>
          </div>
            <div className="w-full md:hidden flex">
            <InputField
              type="text"
              name=""
              placeholder="Zipcode"
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-[1rem] 2xl:text-[1.2vw]"
            />
            </div>
          <textarea
            placeholder="Enter notes..."
            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-[1rem] 2xl:text-[1.2vw]"
          />
        </div>

        <button className="w-full mt-4 bg-teal-500 text-white py-2 rounded-lg text-center font-bold hover:bg-teal-600 transition-all">
          Next
        </button>
      </div>
    </div>
  );
}
