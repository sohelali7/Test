"use client";

import { useState, ChangeEvent, useRef } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";
import { UploadCloud } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components";
import { UseFormSetValue, UseFormRegister, FieldErrors } from "react-hook-form";
import { ICreateVendorServicesResponseData } from "@/services";
import { useUploadImagesToS3Mutation } from "@/services/apis/clients/community-client/query-hooks/useUploadImagesToS3Mutation";

type Props = {
  register: UseFormRegister<ICreateVendorServicesResponseData>;
  setValue: UseFormSetValue<ICreateVendorServicesResponseData>;
  errors: FieldErrors<ICreateVendorServicesResponseData>;
};

export function AddPackages({ register, setValue, errors }: Props) {
  const [packages, setPackages] = useState([{ id: 1, image: "" }]);
  const inputRef = useRef<HTMLInputElement>(null);
  const [productImage, setProductImage] = useState<string>("");

  const { onUploadImages } = useUploadImagesToS3Mutation({
    onSuccessCallback: (uploadedUrls) => {
      // Update the displayed images with the URLs returned from S3
      setProductImage(uploadedUrls[0]);
    },
    onErrorCallback: (err) => {
      console.error("Error uploading images:", err.message);
    },
  });
  const processFiles = (files: File[]) => {
    const validImages = files.filter((file) => file.type.startsWith("image/"));
    // Check if any valid image exceeds the 1MB size limit
    const exceededSize = validImages.some(
      (file) => file.size > 1 * 1024 * 1024
    ); // 1MB = 1 * 1024 * 1024 bytes

    if (exceededSize) {
      alert("File size exceeds the 1MB limit. Please select smaller files.");
      return; // Exit the function if a file exceeds the size limit
    }

    if (validImages.length > 0) {
      const formData = new FormData();
      validImages.forEach((file) => {
        formData.append("gallery", file); // Append each file to the form data
      });

      // Trigger the mutation to upload images
      onUploadImages(formData);
    }
  };
  const handleBrowseFiles = (e: React.ChangeEvent<HTMLInputElement>): void => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      processFiles(selectedFiles);
    }
  };

  const addPackage = () => {
    setPackages([...packages, { id: packages.length + 1, image: "" }]);
  };

  const removePackage = (id: number) => {
    setPackages(packages.filter((pkg) => pkg.id !== id));
  };

  const handleImageChange = (
    event: ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      const newPackages = [...packages];
      newPackages[index].image = productImage;
      setPackages(newPackages);
      setValue(`packages.${index}.image`, productImage); // Register the image in form
    }
  };

  return (
    <div>
      {packages.map((pkg, index) => (
        <div key={pkg.id} className="bg-white shadow-md rounded-lg p-4 mb-4">
          {/* Header */}
          <div className="flex justify-between items-center border-b pb-2 mb-4">
            <h2 className="text-lg font-semibold">Add Package</h2>
            <div className="flex space-x-2">
              <button
                type="button"
                onClick={addPackage}
                className="bg-purple-500 text-white p-2 rounded-full hover:bg-purple-600"
              >
                <FiPlus />
              </button>
              {/* Button to remove a package (only visible if more than one package exists) */}
              {packages?.length > 1 && (
                <button
                  type="button"
                  onClick={() => removePackage(pkg.id)}
                  className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
                >
                  <FiMinus />
                </button>
              )}
            </div>
          </div>

          {/* Image Upload */}
          <div className="flex items-center justify-center w-full">
            <div className="border-2 border-dashed flex flex-col md:flex-row justify-between items-center border-gray-300 rounded-lg p-4 w-full my-4">
              <label
                htmlFor={`packages.${index}.image`}
                className="flex flex-row items-center justify-center space-y-2 cursor-pointer"
              >
                <input
                  type="file"
                  ref={inputRef}
                  onChange={handleBrowseFiles}
                  style={{ display: "none" }}
                />
                {pkg.image ? (
                  <Image
                    src={pkg.image}
                    alt="Uploaded"
                    width={80}
                    height={80}
                    className="rounded-lg object-cover"
                  />
                ) : (
                  <UploadCloud className="w-10 h-10 text-blue-500" />
                )}
                <span className="text-gray-500 text-[1rem] 2xl:text-[1.1vw] pl-4 2xl:pl-[2vw]">
                  Drag and drop image here, or click to add (jpg, png)
                </span>
                <input
                  type="file"
                  id={`packages.${index}.image`}
                  accept="image/png, image/jpeg"
                  className="hidden"
                  onChange={(e) => handleImageChange(e, index)}
                />
              </label>
              <Button
                customeclass=""
                title="Upload"
                variant="purple"
                widthClass="2xl:w-[10vw] w-[8rem]"
                heightClass="2xl:h-[3vw] h-[3rem]"
              />
            </div>
          </div>

          {/* Service Name */}
          <div className="mb-4">
            <label className="block text-gray-600 mb-1">Service</label>
            <input
              type="text"
              {...register(`packages.${index}.name`, {
                required: "Service name is required",
              })}
              className="w-full border rounded-lg px-3 py-2"
              placeholder="Service Name"
            />
            {errors?.packages?.[index]?.name && (
              <p className="text-red-500 text-sm">
                {errors.packages[index].name?.message}
              </p>
            )}
          </div>

          {/* Cost & Duration */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-gray-600 mb-1">Cost</label>
              <input
                type="number"
                {...register(`packages.${index}.price`, {
                  required: "Cost is required",
                  pattern: {
                    value: /^\d+(\.\d{1,2})?$/,
                    message: "Enter a valid cost (e.g., 100 or 100.50)",
                  },
                })}
                className="w-full border rounded-lg px-3 py-2"
                placeholder="$0"
              />
              {errors?.packages?.[index]?.price?.message && (
                <p className="text-red-500 text-sm">
                  {errors.packages[index].price?.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-gray-600 mb-1">Duration</label>
              <select
                {...register(`packages.${index}.duration`, {
                  required: "Duration is required",
                })}
                className="w-full border rounded-lg px-3 py-2"
              >
                <option value="">Select</option>
                <option value="30min">30 Minutes</option>
                <option value="1hr">1 Hour</option>
                <option value="2hr">2 Hours</option>
              </select>
              {errors?.packages?.[index]?.duration && (
                <p className="text-red-500 text-sm">
                  {errors.packages[index].duration?.message}
                </p>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="mb-4">
            <label className="block text-gray-600 mb-1">
              Service Description
            </label>
            <textarea
              {...register(`packages.${index}.description`, {
                required: "Description is required",
              })}
              className="w-full border rounded-lg px-3 py-2"
              placeholder="Details"
            />
            {errors?.packages?.[index]?.description && (
              <p className="text-red-500 text-sm">
                {errors.packages[index].description?.message}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
