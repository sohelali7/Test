"use client";

import { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";
import { UseFormRegister, FieldErrors } from "react-hook-form";
import { useUploadImagesToS3Mutation } from "@/services/apis/clients/community-client/query-hooks/useUploadImagesToS3Mutation";
import { ProductImages } from "../product-image";
import { InputField } from "@/components";
import { ICreateServicesPayload } from "@/services";

type Props = {
  register: UseFormRegister<ICreateServicesPayload>;
  errors: FieldErrors<ICreateServicesPayload>;
  browserPackagesImage: (
    image: string,
    subIndex: number,
    pkgIndex: number
  ) => void;
};

export function AddPackages({ register, errors, browserPackagesImage }: Props) {
  const [packages, setPackages] = useState([{ id: 1 }]);

  const { onUploadImages } = useUploadImagesToS3Mutation({
    onSuccessCallback: (uploadedUrls) => {
      const imageUrl = uploadedUrls[0];
      const lastIndex = packages.length - 1;
      browserPackagesImage(imageUrl, 0, lastIndex); // subIndex = 0 for now
    },
    onErrorCallback: (err) => {
      console.error("Error uploading images:", err.message);
    },
  });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const processFiles = (files: File[], index: number) => {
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

  const handleBrowseFiles = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ): void => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      processFiles(selectedFiles, index);
    }
  };

  const addPackage = () => {
    setPackages([...packages, { id: packages.length + 1 }]);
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
              onImageUpload={(image) => {
                browserPackagesImage(image, 0, index); // subIndex = 0
              }}
              onSelected={(e) => handleBrowseFiles(e, index)}
            />
          </div>

          <div className="mb-4">
            <InputField
              type="text"
              label="Service"
              {...register(`subservices.0.packages.${index}.name`, {
                required: "Service name is required",
              })}
              className="w-full border rounded-lg px-3 py-2"
              placeholder="Service Name"
            />
            {errors?.subservices?.[0]?.packages?.[index]?.name && (
              <p className="text-red-500 text-sm">
                {errors.subservices[0]?.packages?.[index]?.name?.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <InputField
                type="number"
                label="Cost"
                {...register(`subservices.0.packages.${index}.price`, {
                  required: "Cost is required",
                  pattern: {
                    value: /^\d+(\.\d{1,2})?$/,
                    message: "Enter a valid cost (e.g., 100 or 100.50)",
                  },
                })}
                className="w-full border rounded-lg px-3 py-2"
                placeholder="$0"
              />
              {errors?.subservices?.[0]?.packages?.[index]?.price && (
                <p className="text-red-500 text-sm">
                  {errors.subservices[0]?.packages?.[index]?.price?.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-gray-600 mb-1">Duration</label>
              <select
                {...register(`subservices.0.packages.${index}.duration`, {
                  required: "Duration is required",
                })}
                className="w-full border rounded-lg px-3 py-2"
              >
                <option value="">Select</option>
                <option value="30min">30 Minutes</option>
                <option value="1hr">1 Hour</option>
                <option value="2hr">2 Hours</option>
              </select>
              {errors?.subservices?.[0]?.packages?.[index]?.duration && (
                <p className="text-red-500 text-sm">
                  {errors.subservices[0]?.packages?.[index]?.duration?.message}
                </p>
              )}
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-gray-600 mb-1">
              Service Description
            </label>
            <textarea
              {...register(`subservices.0.packages.${index}.description`, {
                required: "Description is required",
              })}
              className="w-full border rounded-lg px-3 py-2"
              placeholder="Details"
            />
            {errors?.subservices?.[0]?.packages?.[index]?.description && (
              <p className="text-red-500 text-sm">
                {errors.subservices[0]?.packages?.[index]?.description?.message}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
