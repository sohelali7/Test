"use client";

import { InputField } from "@/components";
import { useState } from "react";

/**
 * ProductVariants Component
 * 
 * A form component for managing product variants including color, size, material, weight,
 * and an option to specify if different prices apply to variants.
 * 
 * @component
 * @returns {JSX.Element} The rendered ProductVariants component.
 */
export function ProductVariants() {
  /**
   * State to track whether different prices apply to product variants.
   * @type {[string, Function]} differentPrices - The selected option for different pricing.
   */
  const [differentPrices, setDifferentPrices] = useState("");

  return (
    <div className="p-6 bg-white shadow-lg rounded-lg w-full">
      <h2 className="text-[1.1rem] 2xl:text-[1.1vw] font-semibold mb-4">Product Variants</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Input field for Color */}
        <div>
          <label className="block text-[1rem] 2xl:text-[1vw] font-medium text-gray-700">Color</label>
          <InputField
            type="text"
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 text-[1rem] 2xl:text-[1vw]"
            placeholder="Enter color" 
            name={"color"} 
          />
        </div>
        {/* Input field for Size */}
        <div>
          <label className="block text-[1rem] 2xl:text-[1vw] font-medium text-gray-700">Size</label>
          <InputField
            type="text"
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 text-[1rem] 2xl:text-[1vw]"
            placeholder="Enter size"
            name={"size"} 
          />
        </div>
        {/* Input field for Material */}
        <div>
          <label className="block text-[1rem] 2xl:text-[1vw] font-medium text-gray-700">Material</label>
          <InputField
            type="text"
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 text-[1rem] 2xl:text-[1vw]"
            placeholder="Enter material"
            name={"material"} 
          />
        </div>
        {/* Input field for Weight */}
        <div>
          <label className="block text-[1rem] 2xl:text-[1vw] font-medium text-gray-700">Weight</label>
          <InputField
            type="text"
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 text-[1rem] 2xl:text-[1vw]"
            placeholder="Enter weight"
            name={"weight"} 
          />
        </div>
        {/* Dropdown for Different Prices for Variants */}
        <div className="md:col-span-2">
          <label className="block font-medium text-gray-700 text-[1rem] 2xl:text-[1vw]">
            Different Prices for Variants?
          </label>
          <select
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 text-[1rem] 2xl:text-[1vw]"
            value={differentPrices}
            onChange={(e) => setDifferentPrices(e.target.value)}
          >
            <option value="" className="text-[1rem] 2xl:text-[1vw]">Select an option</option>
            <option value="yes" className="text-[1rem] 2xl:text-[1vw]">Yes</option>
            <option value="no" className="text-[1rem] 2xl:text-[1vw]">No</option>
          </select>
        </div>
      </div>
    </div>
  );
}
