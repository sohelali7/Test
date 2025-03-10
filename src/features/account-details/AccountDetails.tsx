'use client'

/**
 * AccountDetails Component
 *
 * This component renders a user account details form, including fields for profile image,
 * full name, email, mobile number, subject, and address.
 * It includes styling for responsiveness and accessibility.
 */

import { Dropdown, InputField, VendorHeadingTitle } from "@/components";
import { ImageRegistry } from "@/constants";
import Image from "next/image";
import { FaCamera } from "react-icons/fa";

/**
 * Renders the Account Details form
 * @returns {JSX.Element} The account details form component
 */
export function AccountDetails() {
  return (
    <div className="px-4 md:px-10 xl:px-[4vw] py-2 lg:py-[2vw] bg-[#f8f7fa]">
      {/* Container for the form */}
      <VendorHeadingTitle
        title="Account"
        breadcrumbs={[{ label: "Dashboard", href: "#" }, { label: "Account" }]}
      />
      <div className="shadow-lg rounded-lg bg-white p-[2rem] 2xl:p-[2vw]">
        <h2 className="text-[1.3rem] 2xl:text-[1.3vw] font-semibold mb-4">
          General Information
        </h2>

        {/* Profile Picture Section */}
        <div className="flex flex-col items-center mb-4 relative">
          <div className="w-[6rem] 2xl:w-[10vw] 2xl:h-[10vw] h-[6rem] border-dashed border border-gray-400 2xl:p-[1vw] p-[1rem] bg-gray-100 rounded-full flex items-center justify-center relative">
            <Image
              src={ImageRegistry.profile}
              alt="Profile"
              width={100}
              height={100}
              className="w-full h-full object-contain rounded-full"
            />
            {/* Camera icon for profile picture update */}
            <FaCamera
              size={25}
              className="absolute bottom-0  right-0 2xl:right-[2vw] bg-white p-1 rounded-full text-purple-500 text-lg w-[1.8rem] h-[1.8rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]"
            />
          </div>
        </div>

        {/* Full Name Input Field */}
        <div>
          <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
            Full Name
          </label>
          <InputField
            type="text"
            labelStyle="2xl:text-[1vw]"
            name="fullName"
            className="w-full bg-gray-100 mt-1 p-2 2xl:p-[1vw] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder:text-[1rem] 2xl:placeholder:text-[1vw] placeholder-black"
            placeholder="Enter your full name"
            required
          />
        </div>

        {/* Email and Mobile Number Input Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
              Email
            </label>
            <InputField
              type="email"
              name="email"
              className="w-full bg-gray-100 mt-1 p-2 2xl:p-[1vw] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder:text-[1rem] 2xl:placeholder:text-[1vw] placeholder-black"
              placeholder="Enter your email"
              required
            />
          </div>
          <div>
            <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
              Mobile
            </label>
            <Dropdown
              options={[""]}
              onSelect={() => console.log()}
              placeholder="Select category"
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
            className="w-full bg-gray-100 mt-1 p-2 2xl:p-[1vw] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder:text-[1rem] 2xl:placeholder:text-[1vw] placeholder-black"
            placeholder="Enter subject"
            required
          />
        </div>

        {/* Address Textarea */}
        <div>
          <label className="block text-gray-600 text-[1rem] 2xl:text-[1vw]">
            Address
          </label>
          <textarea
            name="Address"
            className="w-full bg-gray-100 mt-1 p-2 2xl:p-[1vw] rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder:text-[1rem] 2xl:placeholder:text-[1vw] placeholder-black"
            placeholder="Write your message"
            required
          />
        </div>
      </div>
    </div>
  );
}
