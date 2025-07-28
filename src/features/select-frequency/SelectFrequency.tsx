"use client";

import { Button, InputField } from "@/components";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useServiceStore } from "@/services"; //  Zustand store

// Define allowed frequency types
type FrequencyType = "One-time" | "Weekly" | "Bi-weekly" | "Monthly";

//  Updated constants (fix label names)
const frequencies: { label: FrequencyType; discount: string }[] = [
  { label: "One-time", discount: "" },
  { label: "Weekly", discount: "" },
  { label: "Bi-weekly", discount: "" },
  { label: "Monthly", discount: "" },
];

export function SelectFrequency() {
  const router = useRouter();
  const { addItem } = useServiceStore();

  //  Use correct type
  const [selected, setSelected] = useState<FrequencyType>("One-time");
  const [location, setLocation] = useState("");
  // const [zipcode, setZipcode] = useState("");
  const [note, setNote] = useState("");

  const handleNavigate = () => {
    addItem({
      frequency: selected,
      customerAddress: location,
      // customerZipcode: zipcode,
      note: note,
    });

    router.push("/service-checkout-cart");
  };

  return (
    <div className="bg-white px-4 2xl:px-[1vw] md:px-10 xl:px-[4vw] 2xl:py-[0.5vw] py-2 lg:py-[2vw]">
      <div className="w-full flex flex-col items-center justify-center 2xl:gap-[1.5vw]">
        <h2 className="text-[2.5rem] 2xl:text-[2.5vw] font-bold text-center 2xl:mb-[1vw] mb-4">
          Select Frequency
        </h2>

        <div className="flex flex-col items-center space-y-2">
          <p className="text-[1rem] 2xl:text-[1.5vw] font-medium p-4  text-mutedBlueGray">
            Recurring
          </p>
          <div className="flex justify-between  md:flex-row gap-4 flex-wrap  md:gap-3 2xl:gap-[1vw]">
            {frequencies.map((freq) => (
              <button
                key={freq.label}
                className={`px-4  2xl:px-[1.2vw] 2xl:py-[1vw] py-2 border rounded-lg 2xl:rounded-[0.5vw] text-[1rem] 2xl:text-[1vw] font-medium transition-all  ${
                  selected === freq.label
                    ? "border-cardViolet text-cardViolet bg-darkGray"
                    : "border-darkGray text-mutedBlueGray bg-white"
                }`}
                onClick={() => setSelected(freq.label)}
              >
                {freq.label}
              </button>
            ))}
          </div>
          {/* <div className="text-[1rem] 2xl:[1.5vw] text-gray-500 flex gap-[4rem] pl-[3rem] justify-between  ">
            {frequencies.map((freq) => (
              <p
                key={freq.label}
                // className={selected === freq.label ? "block" : "hidden"}
              >
                {freq.discount}
              </p>
            ))}
          </div> */}
        </div>

        <div className="my-4 2xl:my-[1vw] space-y-3 w-full md:w-[33rem] 2xl:w-[33vw] ">
          <div className="flex flex-col md:flex-row gap-3 2xl:gap-[0.75vw]">
            <div className="w-full">
              <p className="text-mutedBlueGray text-[1rem] font-semibold 2xl:text-[1.1vw] 2xl:pb-[0.5vw]">
                Address
              </p>
              <InputField
                type="text"
                name="location"
                placeholder="Enter a Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full p-2 2xl:p-[0.5vw] border rounded-lg focus:outline-none focus:ring-2 focus:ring-cardViolet text-[1rem] 2xl:text-[1vw]"
              />
            </div>
            {/* <div className="w-full md:w-1/4 xl:w-1/4 2xl:w-[10vw]">
              <InputField
                label="Zipcode"
                type="text"
                name="zipcode"
                placeholder="Zipcode"
                value={zipcode}
                onChange={(e) => setZipcode(e.target.value)}
                className="w-full p-2 border rounded-lg focus:outline-none focus:ring2 focus:ringpurple-500 text-[1rem] 2xl:text-[1vw]"
              />
            </div> */}
          </div>
          <div>
            <p className="text-[1rem] font-semibold text-mutedBlueGray 2xl:text-[1.1vw] 2xl:pb-[0.5vw]">
              Notes
            </p>
            <textarea
              placeholder="Enter notes..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full p-2 2xl:p-[0.5vw] border rounded-lg 2xl:rounded-[0.5vw]  focus:outline-none focus:ring-2 focus:ring-cardViolet text-[1rem] 2xl:text-[1.2vw]"
            />
          </div>
        </div>

        <div className="pb-4 2xl:pb-[1vw]">
          <Button
            title=" Next"
            customeclass=""
            variant="teal"
            widthClass="w-[20vw]"
            onClick={handleNavigate}
          />
        </div>
      </div>
    </div>
  );
}
