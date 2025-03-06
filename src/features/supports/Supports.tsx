"use client";

import { Button, InputField } from "@/components";
import React, { useState } from "react";

/**
 * Interface representing the structure of the form data.
 */
interface FormData {
  fullName: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
}

/**
 * Support Form Component
 *
 * This component renders a support/contact form where users can enter their details,
 * including full name, email, mobile number, subject, and message. The form data is
 * managed using React's useState hook.
 *
 * @returns {JSX.Element} The rendered Support form component.
 */
export function Supports() {
  // State to manage form data
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    mobile: "",
    subject: "",
    message: "",
  });

  /**
   * Handles input changes and updates the form data state.
   *
   * @param {React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>} e - The input change event.
   */
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  /**
   * Handles form submission.
   *
   * @param {React.FormEvent<HTMLFormElement>} e - The form submission event.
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
        {/* Form Element */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name Input Field */}
          <div>
            <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
              Full Name
            </label>
            <InputField
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className="w-full bg-gray-100 mt-1 p-2 2xl:p-[1vw] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder:text-[1rem] 2xl:placeholder:text-[1vw]"
              placeholder="Enter your full name"
              required
            />
          </div>

          {/* Email and Mobile Input Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
                Email
              </label>
              <InputField
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-gray-100 mt-1 p-2 2xl:p-[1vw] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder:text-[1rem] 2xl:placeholder:text-[1vw]"
                placeholder="Enter your email"
                required
              />
            </div>
            <div>
              <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
                Mobile
              </label>
              <InputField
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                className="w-full bg-gray-100 mt-1 p-2 2xl:p-[1vw] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder:text-[1rem] 2xl:placeholder:text-[1vw]"
                placeholder="Enter mobile number"
                required
              />
            </div>
          </div>

          {/* Subject Input Field */}
          <div>
            <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
              Subject
            </label>
            <InputField
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className="w-full bg-gray-100 mt-1 p-2 2xl:p-[1vw] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder:text-[1rem] 2xl:placeholder:text-[1vw]"
              placeholder="Enter subject"
              required
            />
          </div>

          {/* Message Textarea Field */}
          <div>
            <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
              Message
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="w-full bg-gray-100 mt-1 p-2 2xl:p-[1vw] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder:text-[1rem] 2xl:placeholder:text-[1vw]"
              placeholder="Write your message"
              required
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-start">
            <Button
              customeclass=""
              variant="purple"
              title="send"
              heightClass="h-[3rem] 2xl:h-[3vw]"
              widthClass="w-[8rem] 2xl:w-[9vw]"
            />
          </div>
        </form>
      </div>
    </div>
  );
}
