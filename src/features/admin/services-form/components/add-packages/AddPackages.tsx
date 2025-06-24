"use client";

import { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";
import { UploadCloud } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components";

export function AddPackages() {
  /** State to manage the list of packages, each with an id and optional image */
  const [packages, setPackages] = useState([{ id: 1, image: null }]);

  /** Function to add a new package to the list */
  const addPackage = () => {
    setPackages([...packages, { id: packages.length + 1, image: null }]);
  };

  /** Function to remove a package by its id */
  const removePackage = (id: number) => {
    setPackages(packages.filter((pkg) => pkg.id !== id));
  };

  // const handleImageChange = (event, id) => {
  //   const file = event.target.files[0];
  //   setPackages(packages.map(pkg => (pkg.id === id ? { ...pkg, image: file } : pkg)));
  // };

  return (
    <div>
      {packages.map((pkg) => (
        <div key={pkg.id} className="bg-white shadow-md rounded-lg p-4 mb-4">
          {/* Header Section with Title and Add/Remove Buttons */}
          <div className="flex justify-between items-center border-b pb-2 mb-4">
            <h2 className="text-lg font-semibold">Add Package</h2>
            <div className="flex space-x-2">
              {/* Button to add a new package */}
              <button
                onClick={addPackage}
                className="bg-purple-500 text-white p-2 rounded-full hover:bg-purple-600"
              >
                <FiPlus />
              </button>
              {/* Button to remove a package (only visible if more than one package exists) */}
              {packages.length > 1 && (
                <button
                  onClick={() => removePackage(pkg.id)}
                  className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
                >
                  <FiMinus />
                </button>
              )}
            </div>
          </div>

          {/* Image Upload Section */}
          <div className="flex items-center justify-center w-full">
            <div className="border-2 border-dashed flex flex-col md:flex-row justify-between items-center border-gray-300 rounded-lg p-4 w-full my-4">
              <div>
                <label
                  htmlFor={`imageUpload-${pkg.id}`}
                  className="flex flex-row items-center justify-center space-y-2 cursor-pointer"
                >
                  {/* Show uploaded image if available, otherwise show upload icon */}
                  {pkg.image ? (
                    <Image
                      src={URL.createObjectURL(pkg.image)}
                      alt="Uploaded"
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                  ) : (
                    <UploadCloud className="w-10 h-10 text-blue-500" />
                  )}
                  <span className="text-gray-500 text-[1rem] 2xl:text-[1.1vw] pl-4 2xl:pl-[2vw]">
                    Drag and drop image here, or click to add (jpg, png)
                  </span>
                  {/* Hidden file input for image upload */}
                  <input
                    type="file"
                    id={`imageUpload-${pkg.id}`}
                    accept="image/png, image/jpeg"
                    className="hidden"
                    // onChange={(event) => handleImageChange(event, pkg.id)}
                  />
                </label>
              </div>
              {/* Upload Button */}
              <div>
                <Button
                  customeclass=""
                  title="Upload"
                  variant="purple"
                  widthClass="2xl:w-[10vw] w-[8rem]"
                  heightClass="2xl:h-[3vw] h-[3rem]"
                />
              </div>
            </div>
          </div>

          {/* Package Details Form */}
          <div className="mb-4">
            <label className="block text-gray-600 mb-1">Service</label>
            <input
              type="text"
              className="w-full border rounded-lg px-3 py-2"
              placeholder="Service Name"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            {/* Cost Field (Read-Only) */}
            <div>
              <label className="block text-gray-600 mb-1">Cost</label>
              <input
                type="text"
                className="w-full border rounded-lg px-3 py-2"
                value="AED 0"
                readOnly
              />
            </div>
            {/* Duration Dropdown */}
            <div>
              <label className="block text-gray-600 mb-1">Duration</label>
              <select className="w-full border rounded-lg px-3 py-2">
                <option>Select</option>
              </select>
            </div>
          </div>

          {/* Service Description Field */}
          <div>
            <label className="block text-gray-600 mb-1">
              Service Description
            </label>
            <textarea
              className="w-full border rounded-lg px-3 py-2"
              placeholder="Details"
            ></textarea>
          </div>
        </div>
      ))}
    </div>
  );
}
