import React, { useState } from "react";
import { InputField, Dropdown } from "@/components";
import { ProductFormData } from "@/services";

/**
 * Props interface for GeneralInformation component.
 */
interface GeneralInformationProps {
  /** Form data containing product information */
  brandData: string[];
  /** Function to handle input field changes */
  handleChange: (field: string, value: string | number) => void;
  handleSelectBrand: (value: string) => void;
  description: string;
  name: string;
  handleSelectCategory: (value: string) => void;
  handleSelectSubCategory: (value: string) => void;
  categoryOptions: string[];
  subCategoryOptions: string[];
  formData?: ProductFormData;
  tags: string[];
  setTags: React.Dispatch<React.SetStateAction<string[]>>;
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
  name,
  handleSelectCategory,
  handleSelectSubCategory,
  categoryOptions,
  subCategoryOptions,
  formData,
  tags,
  setTags,
}) => {
  const [inputValue, setInputValue] = useState("");

  // Add tag when Enter is pressed
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && inputValue.trim() !== "") {
      e.preventDefault();
      if (!tags.includes(inputValue.trim())) {
        setTags([...tags, inputValue.trim()]);
      }
      setInputValue("");
    }
  };

  // Remove tag
  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };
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
        value={name}
        onChange={(e) => handleChange("name", e.target.value)}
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
          <div className="flex flex-wrap gap-2 mt-2">
            {tags.map((tag, index) => (
              <div
                key={index}
                className="flex items-center bg-gray-200 text-sm px-3 py-1 rounded-full"
              >
                <span>{tag}</span>
                <button
                  onClick={() => removeTag(tag)}
                  className="ml-2 text-red-500 hover:text-red-700"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a tag and press Enter"
            className="mt-2 w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Brand and SKU Dropdowns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
        <div>
          <InputField
            label="Brand Name"
            type="text"
            name="brandName"
            value={formData?.brandName}
            onChange={(e) => handleChange("brandName", e.target.value)}
            required
          />
        </div>
        <div>
          <InputField
            label="SKU"
            type="text"
            name="sku"
            value={formData?.sku}
            onChange={(e) => handleChange("sku", e.target.value)}
            required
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
