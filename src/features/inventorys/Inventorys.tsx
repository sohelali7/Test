"use client";

import { Dropdown, InputField } from "@/components";
import React, { useState } from "react";

/**
 * Interface defining the structure of form data.
 */
interface FormData {
  fullName: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
}

/**
 * Inventorys Component - A form to collect inventory details.
 *
 * This component allows users to enter product details such as name, category, stock quantity,
 * unit price, total value, supplier, and status.
 */
export function Inventorys() {
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    mobile: "",
    subject: "",
    message: "",
  });

  /**
   * Handles input field changes and updates the form data state.
   * @param {React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>} e - The input change event.
   */
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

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
              value={formData.fullName}
              onChange={handleChange}
              className="w-full bg-gray-100 mt-1 p-2 2xl:p-[1vw] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder:text-[1rem] 2xl:placeholder:text-[1vw]"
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
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-gray-100 mt-1 p-2 2xl:p-[1vw] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder:text-[1rem] 2xl:placeholder:text-[1vw]"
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
                value={formData.mobile}
                onChange={handleChange}
                className="w-full bg-gray-100 mt-1 p-2 2xl:p-[1vw] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder:text-[1rem] 2xl:placeholder:text-[1vw]"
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
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-gray-100 mt-1 p-2 2xl:p-[1vw] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder:text-[1rem] 2xl:placeholder:text-[1vw]"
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
                value={formData.mobile}
                onChange={handleChange}
                className="w-full bg-gray-100 mt-1 p-2 2xl:p-[1vw] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder:text-[1rem] 2xl:placeholder:text-[1vw]"
                placeholder="Enter supplier"
                required
              />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
