"use client";
import { InputField } from "@/components";
import { ICreateVendorServicesResponseData } from "@/services";
import { UseFormSetValue, UseFormRegister, FieldErrors } from "react-hook-form";
import { ProductImages } from "../product-image";

type Props = {
  register: UseFormRegister<ICreateVendorServicesResponseData>;
  setValue: UseFormSetValue<ICreateVendorServicesResponseData>;
  errors: FieldErrors<ICreateVendorServicesResponseData>;
  browserImage:(image:string)=>void;
};

export const GeneralInformation: React.FC<Props> = ({ register, errors,browserImage }) => {
  return (
    <div className="shadow-lg rounded-lg bg-white p-4 ">
      <h2 className="text-lg font-semibold mb-4">General Information</h2>
      <div className="my-2">
        <ProductImages
          onImageUpload={browserImage}
        />
      </div>

      <div className="grid grid-cols-2 gap-4 px-4">
        {/* Product Name Input */}
        <div>
          <InputField
            label="service Name"
            type="text"
            {...register("serviceName", {
              required: "service Name is required",
            })}
          />
          {errors.serviceName && (
            <p className="text-red-500 text-sm">{errors.serviceName.message}</p>
          )}

        </div>

        <div>
          <label className="block text-gray-600 mb-1">sub Category</label>
          <select
            {...register(`subCategory`, {
              required: "subCategory is required",
            })}
            className="w-full border rounded-lg px-3 py-2"
          >
            <option value="">Select</option>
            <option value="yes">yes</option>
            <option value="No">No</option>
           
          </select>
          {errors.subCategory && (
            <p className="text-red-500 text-sm">{errors.subCategory.message}</p>
          )}
        </div>
      </div>
    </div>
  );
};
