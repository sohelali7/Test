"use client";

import { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";
import { UseFormSetValue, UseFormRegister, FieldErrors } from "react-hook-form";
// import { ICreateVendorServicesResponseData } from "@/services";
import { useUploadImagesToS3Mutation } from "@/services/apis/clients/community-client/query-hooks/useUploadImagesToS3Mutation";
import { ProductImages } from "../product-image";
import { InputField } from "@/components";
import { ICreateServicesPayload } from "@/services";

type Props = {
  register: UseFormRegister<ICreateServicesPayload>;
  setValue: UseFormSetValue<ICreateServicesPayload>;
  errors: FieldErrors<ICreateServicesPayload>;
  browserPackagesImage: (image: string) => void;
};

export function AddPackages({ register, errors, browserPackagesImage }: Props) {
  const [packages, setPackages] = useState([{ id: 1, image: "" }]);
  const [, setProductImage] = useState<string>("");

  const { onUploadImages } = useUploadImagesToS3Mutation({
    onSuccessCallback: (uploadedUrls) => {
      setProductImage(uploadedUrls[0]);
    },
    onErrorCallback: (err) => {
      console.error("Error uploading images:", err.message);
    },
  });

  const processFiles = (files: File[]) => {
    const validImages = files.filter((file) => file.type.startsWith("image/"));
    const exceededSize = validImages.some(
      (file) => file.size > 1 * 1024 * 1024
    );

    if (exceededSize) {
      alert("File size exceeds the 1MB limit. Please select smaller files.");
      return;
    }

    if (validImages.length > 0) {
      const formData = new FormData();
      validImages.forEach((file) => {
        formData.append("gallery", file);
      });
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

  return (
    <div>
      {packages.map((pkg, index) => (
        <div key={pkg.id} className="bg-white shadow-md rounded-lg p-4 mb-4">
          <div className="flex justify-between items-center pb-2 mb-4">
            <h2 className="text-lg font-semibold">Add Package</h2>
            <div className="flex space-x-2">
              {packages.length > 1 ? (
                <button
                  type="button"
                  onClick={() => removePackage(pkg.id)}
                  className="bg-purple-200 text-white p-2 rounded-md hover:bg-purple-600"
                >
                  <FiMinus />
                </button>
              ) : (
                <div />
              )}
              <button
                type="button"
                onClick={addPackage}
                className="bg-purple-500 text-white p-2 rounded-md hover:bg-purple-600"
              >
                <FiPlus />
              </button>
            </div>
          </div>

          <div className="my-2">
            <ProductImages
              onImageUpload={browserPackagesImage}
              onSelected={handleBrowseFiles}
            />
          </div>

          {/* Service Name */}
          <div className="mb-4">
            <InputField
              type="text"
              label="Service"
              {...register(`subservices.${index}.packages.${index}.name`, {
                required: "Service name is required",
              })}
              className="w-full border rounded-lg px-3 py-2"
              placeholder="Service Name"
            />
            {errors?.subservices?.[index]?.packages?.[index]?.name && (
              <p className="text-red-500 text-sm">
                {errors.subservices[index]?.packages?.[index]?.name?.message}
              </p>
            )}
          </div>

          {/* Cost & Duration */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <InputField
                type="number"
                label="Cost"
                {...register(`subservices.${index}.packages.${index}.price`, {
                  required: "Cost is required",
                  pattern: {
                    value: /^\d+(\.\d{1,2})?$/,
                    message: "Enter a valid cost (e.g., 100 or 100.50)",
                  },
                })}
                className="w-full border rounded-lg px-3 py-2"
                placeholder="$0"
              />
              {errors?.subservices?.[index]?.packages?.[index]?.price && (
                <p className="text-red-500 text-sm">
                  {errors.subservices[index]?.packages?.[index]?.price?.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-gray-600 mb-1">Duration</label>
              <select
                {...register(
                  `subservices.${index}.packages.${index}.duration`,
                  {
                    required: "Duration is required",
                  }
                )}
                className="w-full border rounded-lg px-3 py-2"
              >
                <option value="">Select</option>
                <option value="30min">30 Minutes</option>
                <option value="1hr">1 Hour</option>
                <option value="2hr">2 Hours</option>
              </select>
              {errors?.subservices?.[index]?.packages?.[index]?.duration && (
                <p className="text-red-500 text-sm">
                  {
                    errors.subservices[index]?.packages?.[index]?.duration
                      ?.message
                  }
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
              {...register(
                `subservices.${index}.packages.${index}.description`,
                {
                  required: "Description is required",
                }
              )}
              className="w-full border rounded-lg px-3 py-2"
              placeholder="Details"
            />
            {errors?.subservices?.[index]?.packages?.[index]?.description && (
              <p className="text-red-500 text-sm">
                {
                  errors.subservices[index]?.packages?.[index]?.description
                    ?.message
                }
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
