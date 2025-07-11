import React, { useState, useEffect } from "react";
import { InputField, Dropdown } from "@/components";
import { ProductFormData } from "@/services";
import { FieldErrors } from "react-hook-form";

/**
 * Props interface for GeneralInformation component.
 */
interface GeneralInformationProps {
  brandData: string[];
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
  editData?: ProductFormData;
  errors?: FieldErrors<ProductFormData>;
}

/**
 * GeneralInformation Component
 */
export const GeneralInformation: React.FC<GeneralInformationProps> = ({
  handleChange,
  description,
  name,
  handleSelectCategory,
  handleSelectSubCategory,
  categoryOptions,
  subCategoryOptions,
  formData,
  tags,
  setTags,
  editData,
  errors,
}) => {
  const [inputValue, setInputValue] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>(
    editData ? editData.category.name : ""
  );
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>(
    editData ? editData.subcategory.name : ""
  );

  //  Pre-fill tags from editData on initial load
  useEffect(() => {
    if (editData?.popularTags && Array.isArray(editData.popularTags)) {
      setTags(editData.popularTags);
    }
  }, [editData?.popularTags, setTags]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && inputValue.trim() !== "") {
      e.preventDefault();
      if (!tags.includes(inputValue.trim())) {
        setTags([...tags, inputValue.trim()]);
      }
      setInputValue("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  useEffect(() => {
    if (editData?.categoryId) {
      setSelectedCategory(editData.categoryId);
    }
    if (editData?.subcategoryId) {
      setSelectedSubCategory(editData.subcategoryId);
    }
  }, [editData]);

  return (
    <div className="shadow-lg rounded-lg bg-white p-4 2xl:p-[2vw]">
      <h2 className="text-[1.1rem] 2xl:text-[1.3vw] font-bold mb-4">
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
      {errors?.name && (
        <p className="text-red-600 text-sm 2xl:text-[1.2vw] mt-1">
          {errors.name.message}
        </p>
      )}

      {/* Category and Subcategory Dropdowns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-1 xl:py-4">
        <div>
          <label className="block text-gray-600 text-[1rem] 2xl:text-[1.2vw]">
            Category
          </label>
          <Dropdown
            options={categoryOptions}
            onSelect={(value) => {
              setSelectedCategory(value); // update local state
              handleSelectCategory(value); // call parent handler
            }}
            placeholder={selectedCategory || "Select category"} // use selected value as placeholder
          />
        </div>
        {errors?.category && (
          <p className="text-red-600 text-sm 2xl:text-[1.2vw] mt-1">
            {errors?.category?.message}
          </p>
        )}
        <div>
          <label className="block text-gray-600 text-[1rem] 2xl:text-[1.2vw]">
            Sub Category
          </label>
          <Dropdown
            options={subCategoryOptions}
            onSelect={(value) => {
              setSelectedSubCategory(value);
              handleSelectSubCategory(value);
              handleChange("subcategoryId", value);
            }}
            placeholder={selectedSubCategory || "Select subcategory"}
          />
        </div>
        {errors?.subcategory && (
          <p className="text-red-600 text-sm 2xl:text-[1.2vw] mt-1">
            {errors?.subcategory?.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-1 xl:py-4">
        <div>
          <label className="block text-gray-600 text-[1rem] 2xl:text-[1.2vw] ">
            Tags
          </label>
          <div className="flex flex-wrap gap-2 mt-2 ">
            {tags.map((tag, index) => (
              <div
                key={index}
                className="flex items-center bg-gray-200 text-[1rem] 2xl:text-[1.2vw]  px-3 py-1 rounded-full"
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
            className="mt-2 w-full border border-gray-300 rounded px-3 2xl:py-[0.6vw] py-2 focus:outline-none focus:ring2 2xl:text-[1.2vw] text-[1rem] focus:ringblue-500"
          />

          {errors?.popularTags && (
            <p className="text-red-600 text-sm 2xl:text-[1.2vw] mt-1">
              {errors?.popularTags?.message}
            </p>
          )}
        </div>
      </div>

      {/* Brand and SKU Dropdowns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-1 xl:py-4">
        <div>
          <InputField
            label="Brand Name"
            type="text"
            name="brandName"
            value={formData?.brandName}
            onChange={(e) => handleChange("brandName", e.target.value)}
            required
          />
          {errors?.brandName && (
            <p className="text-red-600 text-sm 2xl:text-[1.2vw] mt-1">
              {errors?.brandName?.message}
            </p>
          )}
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
          {errors?.sku && (
            <p className="text-red-600 text-[1rem] 2xl:text-[1.2vw] mt-1">
              {errors?.sku?.message}
            </p>
          )}
        </div>
      </div>

      {/* Product Details Textarea */}
      <div className="py-1 xl:py-4">
        <label className="block text-gray-600 text-[1rem] 2xl:text-[1.2vw]">
          Details
        </label>
        <textarea
          name="description"
          value={description}
          onChange={(e) => handleChange("description", e.target.value)}
          className="flex items-center justify-center w-full p-2 border rounded text-[1rem] 2xl:text-[1.2vw]"
          placeholder="Write your message"
          required
        />
        {errors?.description && (
          <p className="text-red-600 text-[1rem] 2xl:text-[1.2vw] mt-1">
            {errors?.description?.message}
          </p>
        )}
      </div>
    </div>
  );
};
