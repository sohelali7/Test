"use client";
import { InputField } from "@/components";
// import { ICreateVendorServicesResponseData } from "@/services";
import { UseFormSetValue, UseFormRegister, FieldErrors } from "react-hook-form";
import { ProductImages } from "../product-image";
import { FiPlus, FiMinus } from "react-icons/fi";
import { useState } from "react";
import { ICreateServicesPayload } from "@/services";

type Props = {
  register: UseFormRegister<ICreateServicesPayload>;
  setValue: UseFormSetValue<ICreateServicesPayload>;
  errors: FieldErrors<ICreateServicesPayload>;
  browserSubServiceImage: (image: string) => void;
};

export const SubService: React.FC<Props> = ({
  register,
  errors,
  browserSubServiceImage,
}) => {
  const [packages, setPackages] = useState([{ id: 1, image: "" }]);

  const addPackage = () => {
    setPackages([...packages, { id: packages.length + 1, image: "" }]);
  };

  const removePackage = (id: number) => {
    setPackages(packages.filter((pkg) => pkg.id !== id));
  };

  return (
    <>
      {packages.map((pkg, index) => (
        <div key={pkg.id} className="shadow-lg rounded-lg bg-white p-4 mb-4">
          <div className="flex justify-between items-center  pb-2 mb-4"></div>
          <h2 className="text-lg font-semibold mb-4">Sub Service</h2>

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
              <div /> // empty div to maintain space
            )}

            <button
              type="button"
              onClick={addPackage}
              className="bg-purple-500 text-white p-2 rounded-md hover:bg-purple-600"
            >
              <FiPlus />
            </button>
          </div>

          {/* Upload Image */}
          <div className="my-2">
            <ProductImages onImageUpload={browserSubServiceImage} />
            {errors?.subservices?.[index]?.image && (
              <p className="text-red-500 text-sm">
                {errors.subservices[index].image?.message}
              </p>
            )}
          </div>

          {/* Subservice Name Input */}
          <div className="grid grid-cols-1 gap-4 px-4">
            <InputField
              label="Subservice Name"
              type="text"
              {...register(`subservices.${index}.name`, {
                required: "Subservice name is required",
              })}
            />
            {errors?.subservices?.[index]?.name && (
              <p className="text-red-500 text-sm">
                {errors.subservices[index].name?.message}
              </p>
            )}
          </div>
        </div>
      ))}
    </>
  );
};
