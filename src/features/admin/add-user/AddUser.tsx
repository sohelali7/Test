"use client";
import { Dropdown, InputField, VendorHeadingTitle } from "@/components";
import Image from "next/image";
import { FaCamera } from "react-icons/fa";

//  Add Users Component
export function AddUser() {
  return (
    <div className="px-4 md:px-10 xl:px-[4vw] py-2 lg:py-[2vw] bg-[#f8f7fa]">
      {/* heading title */}
      <VendorHeadingTitle
        title="Add Seller"
        breadcrumbs={[{ label: "Dashboard", href: "/admin/dashboard" }, { label: "Add Seller" }]}
        showButton
        buttonTitle="Save"
      />
      {/* form */}
      <div className="shadow-lg rounded-lg bg-white p-[2rem] 2xl:p-[2vw]">
        <h2 className="text-[1.3rem] 2xl:text-[1.3vw] font-semibold mb-6">
          General Information
        </h2>

        <div className="flex flex-col items-center mb-8">
          <div className="w-[6rem] h-[6rem] border-dashed border border-gray-400 p-2 bg-gray-100 rounded-full flex items-center justify-center relative">
            <Image
              src=""
              alt="Profile"
              width={100}
              height={100}
              className="w-full h-full object-contain rounded-full"
            />
            <label className="absolute bottom-0 right-0 bg-white p-1 rounded-full cursor-pointer shadow-md">
              <FaCamera size={20} className="text-purple-500" />
              <input type="file" accept="image/*" className="hidden" />
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-gray-600">Full Name</label>
            <InputField
              type="text"
              name="fullName"
              className="w-full bg-gray-100 mt-1 p-2 rounded-lg focus:ring-2 focus:ring-purple-500"
              placeholder="Enter your full name"
              required
            />
          </div>
          <div>
            <label className="block text-gray-600">Store Name</label>
            <InputField
              type="text"
              name="storeName"
              className="w-full bg-gray-100 mt-1 p-2 rounded-lg focus:ring-2 focus:ring-purple-500"
              placeholder="Enter Store Name"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-gray-600">Email</label>
            <InputField
              type="email"
              name="email"
              className="w-full bg-gray-100 mt-1 p-2 rounded-lg focus:ring-2 focus:ring-purple-500"
              placeholder="Enter your email"
              required
            />
          </div>
          <div>
            <label className="block text-gray-600">Mobile</label>
            <InputField
              type="tel"
              name="mobile"
              className="w-full bg-gray-100 mt-1 p-2 rounded-lg focus:ring-2 focus:ring-purple-500"
              placeholder="Enter your mobile number"
              required
            />
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-gray-600">Address</label>
          <textarea
            name="address"
            className="w-full bg-gray-100 mt-1 p-2 rounded-lg focus:ring-2 focus:ring-purple-500"
            placeholder="Enter your address"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  <div>
    <label className="block text-gray-600">Status</label>
    <Dropdown
      options={["Active", "In Active"]}
      onSelect={(value) => console.log(value)}
      placeholder="Select Status"
    />
  </div>
</div>
      </div>
    </div>
  );
}
