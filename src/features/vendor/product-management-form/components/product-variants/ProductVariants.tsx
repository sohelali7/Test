"use client";

import { InputField } from "@/components";
import { ProductFormData } from "@/services";
import { useState } from "react";

interface DeliveryPackagingProps {
  formData?: ProductFormData;
  handleChange: (field: string, value: string) => void;
}

export function ProductVariants({
  formData,
  handleChange,
}: DeliveryPackagingProps) {
  const [differentPrices, setDifferentPrices] = useState("");
  return (
    <div className="p-6 bg-white shadow-lg rounded-lg w-full">
      <h2 className="text-[1.1rem] 2xl:text-[1.1vw] font-semibold mb-4">
        Product Variants
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Color */}
        <InputField
          label="Color"
          name="color"
          type="text"
          placeholder="Enter color"
          value={formData?.color || ""}
          onChange={(e) => handleChange("color", e.target.value)}
        />

        {/* Size */}
        <InputField
          label="Size"
          name="size"
          type="text"
          placeholder="Enter size"
          // value={formData?. || ""}
          onChange={(e) => handleChange("size", e.target.value)}
        />

        {/* Material */}
        <InputField
          label="Material"
          name="material"
          type="text"
          placeholder="Enter material"
          value={formData?.material || ""}
          onChange={(e) => handleChange("material", e.target.value)}
        />

        {/* Weight */}
        <InputField
          label="Weight"
          name="weight"
          type="text"
          placeholder="Enter weight"
          value={formData?.weightDimension || ""}
          onChange={(e) => handleChange("weightDimension", e.target.value)}
        />

        {/* Different Prices for Variants */}
        <div className="md:col-span-2">
          <label className="block font-medium text-gray-700 text-[1rem] 2xl:text-[1vw]">
            Different Prices for Variants?
          </label>
          <select
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 text-[1rem] 2xl:text-[1vw]"
            value={differentPrices}
            onChange={(e) => setDifferentPrices(e.target.value)}
          >
            <option value="" className="text-[1rem] 2xl:text-[1vw]">
              Select an option
            </option>
            <option value="50" className="text-[1rem] 2xl:text-[1vw]">
              50
            </option>
            <option value="75" className="text-[1rem] 2xl:text-[1vw]">
              75
            </option>
            <option value="100" className="text-[1rem] 2xl:text-[1vw]">
              100
            </option>
          </select>
        </div>
      </div>
    </div>
  );
}
