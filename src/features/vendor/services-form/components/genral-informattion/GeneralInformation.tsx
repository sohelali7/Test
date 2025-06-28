"use client";
import { InputField } from "@/components";
import { ICreateServicesPayload } from "@/services";
import { UseFormSetValue, UseFormRegister, FieldErrors } from "react-hook-form";
import { ProductImages } from "../product-image";
import { FaChevronDown } from "react-icons/fa";

type Props = {
  register: UseFormRegister<ICreateServicesPayload>;
  setValue: UseFormSetValue<ICreateServicesPayload>;
  errors: FieldErrors<ICreateServicesPayload>;
  browserImage: (image: string) => void;
  showImage: string;
};

export const GeneralInformation: React.FC<Props> = ({
  register,
  errors,
  browserImage,
  showImage,
}) => {
  return (
    <div className="shadow-lg rounded-lg bg-white p-4 2xl:p-[2vw] ">
      <h2 className="text-lg 2xl:text-[1.2vw] font-semibold mb-4">
        General Information
      </h2>
      <div className="my-2">
        <ProductImages showImage={showImage} onImageUpload={browserImage} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 md:gap-4 px-4">
        {/* Product Name Input */}
        <div>
          <InputField
            label="Service Name"
            type="text"
            {...register("serviceName", {
              required: "service Name is required",
            })}
          />
          {errors.serviceName && (
            <p className="text-red-500 text-sm">{errors.serviceName.message}</p>
          )}
        </div>

        <div className="mt-1 2xl:pt-[0.5vw] relative w-full">
          <label className="block text-gray-600 mb-1 2xl:text-[1.1vw]">
            Sub Category
          </label>

          <select
            {...register(`subCategory`, {
              required: "subCategory is required",
              setValueAs: (v) => v === "true",
            })}
            className="w-full 2xl:h-[3vw] h-[2.6rem] 2xl:text-[1.1vw] border border-gray-500 rounded-md px-3
             py-[0.7rem]  appearance-none"
          >
            <option value="">Select</option>
            <option value="true">Yes</option>
            <option value="false">No</option>
          </select>

          <div className="pointer-events-none absolute top-[2.6rem] xl:top-[3vw] 2xl:top-[3vw] right-3 flex items-center">
            <FaChevronDown className="w-4 h-4 2xl:w-[1.5vw] 2xl:h-[1.5vw] text-gray-500" />
          </div>

          {errors.subCategory && (
            <p className="text-red-500 text-sm">{errors.subCategory.message}</p>
          )}
        </div>
      </div>
    </div>
  );
};
