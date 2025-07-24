"use client";

import { FiPlus, FiMinus } from "react-icons/fi";
import {
  UseFormRegister,
  FieldErrors,
  useFieldArray,
  Control,
  UseFormSetValue,
  useWatch,
} from "react-hook-form";
import { ProductImages } from "../product-image";
import { InputField } from "@/components";
import { ICreateServicesPayload } from "@/services";
import { useEffect } from "react";
import { FaChevronDown } from "react-icons/fa";

type Props = {
  register: UseFormRegister<ICreateServicesPayload>;
  control: Control<ICreateServicesPayload>;
  errors: FieldErrors<ICreateServicesPayload>;
  setValue: UseFormSetValue<ICreateServicesPayload>;
  browserPackagesImage: (
    image: string,
    subIndex: number,
    pkgIndex: number
  ) => void;
  subIndex: number;
};

export function AddPackages({
  register,
  control,
  errors,
  setValue,
  browserPackagesImage,
  subIndex,
}: Props) {
  useWatch({
    control,
    name: `subservices.${subIndex}.packages`,
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: `subservices.${subIndex}.packages` as const,
  });
  useEffect(() => {
    if (fields.length === 0) {
      append({
        id: "",
        name: "",
        price: 0,
        duration: "",
        description: "",
        image: "",
        rating: 0,
        priceType: "flat",
      });
    }
  }, [fields, append]);

  return (
    <div>
      {fields.map((pkg, index) => (
        <div key={pkg.id} className="bg-white rounded-lg p-4  mb-4">
          {/* Header */}
          <div className="flex justify-between items-center pb-2 mb-4">
            <h2 className="text-lg 2xl:text-[1.3vw] font-semibold">
              Add Package
            </h2>
            <div className="flex space-x-2">
              {fields.length > 1 && (
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="bg-purple-200 text-white p-2 rounded-md hover:bg-purple-600"
                >
                  <FiMinus className="2xl:w-[1.8vw] 2xl:h-[1.8vw]" />
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  append({
                    id: "",
                    name: "",
                    price: 0,
                    duration: "",
                    description: "",
                    image: "",
                    rating: 0,
                    priceType: "flat",
                  })
                }
                className="bg-purple-500 text-white p-2 rounded-md hover:bg-purple-600"
              >
                <FiPlus className="2xl:w-[1.8vw] 2xl:h-[1.8vw]" />
              </button>
            </div>
          </div>

          {/* Image Upload */}
          <div className="my-2">
            <ProductImages
              showImage={pkg.image}
              onImageUpload={(image) => {
                browserPackagesImage(image, subIndex, index);
                setValue(
                  `subservices.${subIndex}.packages.${index}.image`,
                  image
                );
              }}
            />
          </div>

          {/* Name */}
          <div className="mb-4">
            <InputField
              type="text"
              label="Service"
              {...register(
                `subservices.${subIndex}.packages.${index}.name` as const,
                { required: "Service name is required" }
              )}
              className="w-full 2xl:h-[3vw] 2xl:text-[1.1vw] border rounded-lg px-3 py-2"
              placeholder="Service Name"
            />
            {errors?.subservices?.[subIndex]?.packages?.[index]?.name && (
              <p className="text-red-500 text-sm">
                {
                  errors.subservices?.[subIndex]?.packages?.[index]?.name
                    ?.message
                }
              </p>
            )}
          </div>

          {/* Price & Duration */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <InputField
                type="number"
                label="Cost"
                {...register(
                  `subservices.${subIndex}.packages.${index}.price` as const,
                  {
                    required: "Cost is required",
                    pattern: {
                      value: /^\d+(\.\d{1,2})?$/,
                      message: "Enter valid cost (e.g., 100.00)",
                    },
                  }
                )}
                className="w-full 2xl:h-[3vw] 2xl:text-[1.1vw] border rounded-lg px-3 py-2"
                placeholder="$0"
              />
              {errors?.subservices?.[subIndex]?.packages?.[index]?.price && (
                <p className="text-red-500 text-sm">
                  {
                    errors.subservices?.[subIndex]?.packages?.[index]?.price
                      ?.message
                  }
                </p>
              )}
            </div>

            <div className="relative w-full">
              <label className="block 2xl:text-[1.2vw] text-gray-600 mb-1 2xl:mb-[0.5vw]">
                Duration
              </label>

              <select
                {...register(
                  `subservices.${subIndex}.packages.${index}.duration` as const,
                  { required: "Duration is required" }
                )}
                className="w-full 2xl:h-[3vw] h-[2.6rem] 2xl:text-[1.1vw] border rounded-md 
                px-3 py-2 appearance-none"
              >
                <option value="">Select</option>
                <option value="30min">30 Minutes</option>
                <option value="1hr">1 Hour</option>
                <option value="2hr">2 Hours</option>
              </select>

              {/* Down Icon */}
              <div className="pointer-events-none absolute top-[2.6rem] xl:top-[3vw] 2xl:top-[3vw] right-3 flex items-center">
                <FaChevronDown className="w-4 h-4 2xl:w-[1.5vw] 2xl:h-[1.5vw] text-gray-500" />
              </div>

              {errors?.subservices?.[subIndex]?.packages?.[index]?.duration && (
                <p className="text-red-500 text-sm">
                  {
                    errors.subservices?.[subIndex]?.packages?.[index]?.duration
                      ?.message
                  }
                </p>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="mb-4">
            <label className="block 2xl:text-[1.1vw] text-gray-700 mb-1">
              Description
            </label>
            <textarea
              {...register(
                `subservices.${subIndex}.packages.${index}.description` as const,
                { required: "Description is required" }
              )}
              className="w-full 2xl:h-[3vw] 2xl:text-[1.1vw] border rounded-lg px-3 py-2"
              placeholder="Details"
            />
            {errors?.subservices?.[subIndex]?.packages?.[index]
              ?.description && (
              <p className="text-red-500 text-sm">
                {
                  errors.subservices?.[subIndex]?.packages?.[index]?.description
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
