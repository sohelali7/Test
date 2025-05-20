import React from "react";
import { InputField, Dropdown } from "@/components";

/**
 * Props interface for GeneralInformation component.
 */
interface GeneralInformationProps {
  /** Form data containing product information */
  brandData: string[];
  /** Function to handle input field changes */
  handleChange: (field: string, value: string|number) => void;
  handleSelectBrand: (value: string) => void;
  description:string
  productName:string
  handleSelectCategory:(value:string)=>void
  handleSelectSubCategory:(value:string)=>void
  categoryOptions:string[]
  subCategoryOptions:string[]

}

/**
 * GeneralInformation Component
 * 
 * This component renders a form section for entering general product information.
 * It includes fields for product name, category, subcategory, brand, SKU, and details.
 * 
 * @component
 * @param {GeneralInformationProps} props - The component props.
 * @returns {JSX.Element} The rendered component.
 */
export const GeneralInformation: React.FC<GeneralInformationProps> = ({
  // brandData,
  handleChange,
  // handleSelectBrand,
  description,
  // sku,
  productName,
  handleSelectCategory,
  handleSelectSubCategory,
  categoryOptions,
  subCategoryOptions
}) => {
  return (
    <div className="shadow-lg rounded-lg bg-white p-4">
      <h2 className=" text-[1.1rem] 2xl:text-[1.1vw] font-semibold mb-4">
        General Information
      </h2>

      {/* Product Name Input */}
      <InputField
        label="Product Name"
        type="text"
        name="productName"
        value={productName}
        onChange={(e) => handleChange("productName", e.target.value)}
        required
      />

      {/* Category and Subcategory Dropdowns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
        <div>
          <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
            Category
          </label>
          <Dropdown
            options={categoryOptions}
            onSelect={handleSelectCategory}
            placeholder="Select category"
          />
        </div>
        <div>
          <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
            Sub Category
          </label>
          <Dropdown
            options={subCategoryOptions}
            onSelect={handleSelectSubCategory}
            placeholder="Select subcategory"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
        <div>
          <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
            Tags
          </label>
          <Dropdown
            options={categoryOptions}
            onSelect={console.log}
            placeholder="tags"
          />
        </div>
        <div>
          <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
            Types
          </label>
          <Dropdown
            options={subCategoryOptions}
            onSelect={handleSelectSubCategory}
            placeholder="type"
          />
        </div>
      </div>

      {/* Brand and SKU Dropdowns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
        <div>
          {/* <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
            Brand
          </label> */}
          <InputField
            label="Brand"
            type="text"
            name="brand"
            value={productName}
            onChange={(e) => handleChange("brand", e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
            SKU
          </label>
          <Dropdown
            options={["SKU"]}
            onSelect={() => console.log()}
            placeholder="00"
          />
        </div>
      </div>

      {/* Product Details Textarea */}
      <div className="py-4">
        <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
          Details
        </label>
        <textarea
          name="description"
          value={description}
          onChange={(e) => handleChange("description", e.target.value)}
          className="w-full p-2 border rounded"
          placeholder="Write your message"
          required
        />
      </div>
    </div>
  );
};
