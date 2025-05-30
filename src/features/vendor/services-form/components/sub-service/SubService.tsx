"use client";
import { InputField } from "@/components";
import { ICreateVendorServicesResponseData } from "@/services";
import {
  UseFormSetValue,
  UseFormRegister,
  FieldErrors,
} from "react-hook-form";
import { ProductImages } from "../product-image";

type Props = {
  register: UseFormRegister<ICreateVendorServicesResponseData>;
  setValue: UseFormSetValue<ICreateVendorServicesResponseData>;
  errors: FieldErrors<ICreateVendorServicesResponseData>;
  browserSubServiceImage:(image:string)=>void;
};

export const SubService: React.FC<Props> = ({ register, errors,browserSubServiceImage }) => {

  return (
    <div className="shadow-lg rounded-lg bg-white p-4">
      <h2 className="text-lg font-semibold mb-4">Sub Service</h2>

      {/* Upload Image (for first subservice) */}
      <div className="my-2">
        <ProductImages
          onImageUpload={browserSubServiceImage}
        />
        {errors?.subservices?.[0]?.image && (
          <p className="text-red-500 text-sm">
            {errors.subservices[0].image?.message}
          </p>
        )}
      </div>

      {/* Subservice Name Input */}
      <div className="grid grid-cols-1 gap-4 px-4">
        <InputField
          label="Subservice Name"
          type="text"
          {...register("subservices.0.name", {
            required: "Subservice name is required",
          })}
        />
        {errors?.subservices?.[0]?.name && (
          <p className="text-red-500 text-sm">
            {errors.subservices[0].name?.message}
          </p>
        )}
      </div>
    </div>
  );
};
