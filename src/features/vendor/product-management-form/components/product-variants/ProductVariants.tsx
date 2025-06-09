"use client";

import { InputField } from "@/components";
import { ProductFormData } from "@/services";
import { FieldErrors } from "react-hook-form";

interface DeliveryPackagingProps {
  formData?: ProductFormData;
  handleChange: (field: string, value: string) => void;
  errors?: FieldErrors<ProductFormData>;
  variantPrices: string;
}

export function ProductVariants({
  formData,
  handleChange,
  variantPrices,
  errors,
}: DeliveryPackagingProps) {
  return (
    <div className="p-6 bg-white shadow-lg rounded-lg w-full">
      <h2 className="text-[1.1rem] 2xl:text-[1.1vw] font-semibold mb-4">
        Product Variants
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Color */}
        <div>
        <InputField
          label="Color"
          name="color"
          type="text"
          placeholder="Enter color"
          value={formData?.color || ""}
          onChange={(e) => handleChange("color", e.target.value)}
        />
        {errors?.color && (
          <p className="text-red-600 text-sm 2xl:text-[1vw] mt-1">{errors.color.message}</p>
        )}
        </div>
        <div>
        {/* Size */}
        <InputField
          label="Size"
          name="size"
          type="text"
          placeholder="Enter size"
          value={formData?.size || ""}
          onChange={(e) => handleChange("size", e.target.value)}
        />
        {errors?.size && (
          <p className="text-red-600 text-sm 2xl:text-[1vw] mt-1">{errors.size.message}</p>
        )}
        </div>
        {/* Material */}
        <div>
        <InputField
          label="Material"
          name="material"
          type="text"
          placeholder="Enter material"
          value={formData?.material || ""}
          onChange={(e) => handleChange("material", e.target.value)}
        />
        {errors?.material && (
          <p className="text-red-600 text-sm 2xl:text-[1vw] mt-1">{errors.material.message}</p>
        )}
        </div>
        <div>
        {/* Weight */}
        <InputField
          label="Weight"
          name="weight"
          type="text"
          placeholder="Enter weight"
          value={formData?.weight || ""}
          onChange={(e) => handleChange("weight", e.target.value)}
        />
        {errors?.weight && (
          <p className="text-red-600 text-sm 2xl:text-[1vw] mt-1">{errors.weight.message}</p>
        )}
        </div>

        {/* Different Prices for Variants */}

        <div className="md:col-span-2">
          <label className="block font-medium text-gray-700 text-[1rem] 2xl:text-[1vw]">
            Different Prices for Variants?
          </label>
          <select
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 text-[1rem] 2xl:text-[1vw]"
            value={variantPrices}
            onChange={(e) => handleChange("variantPrices", e.target.value)}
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
       
        {errors?.variantPrices && (
          <p className="text-red-600 text-sm 2xl:text-[1vw] mt-1">
            {errors.variantPrices.message}
          </p>
        )}
         </div>
      </div>
    </div>
  );
}
