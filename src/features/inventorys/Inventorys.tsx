"use client";

import { Dropdown, InputField, VendorHeadingTitle } from "@/components";
import React, { useState } from "react";

/**
 * Interface defining the structure of form data.
 */
interface FormData {
  supplier: string;
  productName: string;
  category: string;
  productSubcategory: string;
  stockQuantity: string;
  unitPrice: string;
  totalValue: string;
  status: string;
}

/**
 * Inventorys Component - A form to collect inventory details.
 *
 * This component allows users to enter product details such as name, category, stock quantity,
 * unit price, total value, supplier, and status.
 */
export function Inventorys() {
  const [formData, setFormData] = useState<FormData>({
    productName: "",
    category: "",
    productSubcategory: "",
    stockQuantity: "",
    unitPrice: "",
    totalValue: "",
    supplier: "",
    status: "",
  });

  /**
   * Handles input field changes and updates the form data state.
   * @param {React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>} e - The input change event.
   */
  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };
  console.log("->>>>>>>>>>>", formData);

  /**
   * Handles form submission.
   * @param {React.FormEvent<HTMLFormElement>} e - The form submit event.
   */
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData);
  };

  return (
    <div className="px-4 md:px-10 xl:px-[4vw] py-2 lg:py-[2vw] bg-[#f8f7fa] ">
      <VendorHeadingTitle
        title="Add Inventory"
        breadcrumbs={[
          { label: "Dashboard", href: "#" },
          { label: "Add Inventory" },
        ]}
      />
      <div className="shadow-lg rounded-lg bg-white p-[1rem]">
        <h2 className="text-[1.3rem] 2xl:text-[1.3vw] font-semibold mb-4">
          General Information
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Product Name Input */}
          <div>
            <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
              Product Name
            </label>
            <InputField
              type="text"
              name="fullName"
              value={formData.productName}
              onChange={(e) => handleChange("productName", e.target.value)}
              className="w-full bg-gray-100 mt-1 p-2 2xl:p-[1vw] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder:text-[1rem] 2xl:placeholder:text-[1vw] placeholder-black 2xl:text-[1vw]"
              placeholder="Enter product name"
              required
            />
          </div>

          {/* Category and Sub-Category Dropdowns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
                Category
              </label>
              <Dropdown
                options={["category"]}
                onSelect={() => console.log()}
                placeholder="Select category"
              />
            </div>
            <div>
              <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
                Product Sub Category
              </label>
              <Dropdown
                options={["Sub category"]}
                onSelect={() => console.log()}
                placeholder="Select sub category"
              />
            </div>
          </div>

          {/* Stock Quantity and Unit Price Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
                Stock Quantity
              </label>
              <InputField
                type="number"
                name="email"
                value={formData.stockQuantity}
                onChange={(e) => handleChange("stockQuantity", e.target.value)}
                className="w-full bg-gray-100 mt-1 p-2 2xl:p-[1vw] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder:text-[1rem] 2xl:placeholder:text-[1vw] placeholder-black 2xl:text-[1vw]"
                placeholder="Enter your stock"
                required
              />
            </div>
            <div>
              <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
                Unit Price
              </label>
              <InputField
                type="number"
                name="mobile"
                value={formData.unitPrice}
                onChange={(e) => handleChange("unitPrice", e.target.value)}
                className="w-full bg-gray-100 mt-1 p-2 2xl:p-[1vw] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder:text-[1rem] 2xl:placeholder:text-[1vw] placeholder-black 2xl:text-[1vw]"
                placeholder="Enter unit price"
                required
              />
            </div>
          </div>

          {/* Total Value and Supplier Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
                Total Value
              </label>
              <InputField
                type="number"
                name="totalValue"
                value={formData.totalValue}
                onChange={(e) => handleChange("totalValue", e.target.value)}
                className="w-full bg-gray-100 mt-1 p-2 2xl:p-[1vw] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder:text-[1rem] 2xl:placeholder:text-[1vw] placeholder-black 2xl:text-[1vw]"
                placeholder="Enter your value"
                required
              />
            </div>
            <div>
              <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
                Supplier
              </label>
              <InputField
                type="text"
                name="supplier"
                value={formData.supplier}
                onChange={(e) => handleChange("supplier", e.target.value)}
                className="w-full bg-gray-100 mt-1 p-2 2xl:p-[1vw] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder:text-[1rem] 2xl:placeholder:text-[1vw] placeholder-black 2xl:text-[1vw]"
                placeholder="Enter supplier"
                required
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
                Status
              </label>
              <InputField
                type="status"
                name="Status"
                value={formData.status}
                onChange={(e) => handleChange("status", e.target.value)}
                className="w-full bg-gray-100 mt-1 p-2 2xl:p-[1vw] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder:text-[1rem] 2xl:placeholder:text-[1vw] placeholder-black 2xl:text-[1vw]"
                placeholder="Enter your value"
                required
              />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
