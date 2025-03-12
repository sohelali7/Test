"use client";

import React from "react";
import { InputField, Dropdown } from "@/components";
import { IGeneralInformationProps } from "@/constants/services";

/**
 * GeneralInformation component for product details input form.
 * 
 * @param {GeneralInformationProps} props - Component props.
 */
export const GeneralInformation: React.FC<IGeneralInformationProps> = ({
  formData,
  handleChange,
}) => {
  return (
    <div className="shadow-lg rounded-lg bg-white p-4">
      <h2 className="text-lg font-semibold mb-4">General Information</h2>

      {/* Product Name Input */}
      <InputField
        label="Product Name"
        type="text"
        name="productName"
        value={formData?.productName}
        onChange={(e) => handleChange("productName", e.target.value)}
        required
      />

      {/* Category & Sub Category Dropdowns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
        <div>
          <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
            Category
          </label>
          <Dropdown
            options={["Category"]}
            onSelect={() => console.log()}
            placeholder="Select"
          />
        </div>

        <div>
          <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
            Sub Category
          </label>
          <Dropdown
            options={["Sub Category"]}
            onSelect={() => console.log()}
            placeholder="Sub category"
          />
        </div>
      </div>

      {/* Brand & SUK Dropdowns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
        <div>
          <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
            Brand
          </label>
          <Dropdown
            options={["Brand"]}
            onSelect={() => console.log()}
            placeholder="Select"
          />
        </div>
        <div>
          <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
            SUK
          </label>
          <Dropdown
            options={["SUK"]}
            onSelect={() => console.log()}
            placeholder="00"
          />
        </div>
      </div>

      {/* Details Textarea */}
      <div className="py-4">
        <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
          Details
        </label>
        <textarea
          name="description"
          value={formData?.description}
          onChange={(e) => handleChange("description", e.target.value)}
          className="w-full p-2 border rounded"
          placeholder="Write your message"
          required
        />
      </div>
    </div>
  );
};
