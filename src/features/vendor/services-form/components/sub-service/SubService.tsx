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
  browserSubServiceImage: (image: string, index: number) => void;
};

export const SubService: React.FC<Props> = ({
  register,
  errors,
  browserSubServiceImage,
}) => {
  const [subservice, setSubservice] = useState([{ id: 1, image: "" }]);

  const addSubservice = () => {
    setSubservice([...subservice, { id: subservice.length + 1, image: "" }]);
  };

  const removeSubservice = (id: number) => {
    setSubservice(subservice.filter((subservice) => subservice.id !== id));
  };

  return (
    <>
      {subservice.map((items, index) => (
        <div key={items.id} className="shadow-lg rounded-lg bg-white p-4 mb-4">
          <div className="flex justify-between items-center  pb-2 mb-4">
            <h2 className="text-lg font-semibold mb-4">Sub Service</h2>

            <div className="flex space-x-2">
              {subservice.length > 1 ? (
                <button
                  type="button"
                  onClick={() => removeSubservice(items.id)}
                  className="bg-purple-200 text-white p-2 rounded-md hover:bg-purple-600"
                >
                  <FiMinus />
                </button>
              ) : (
                <div /> // empty div to maintain space
              )}

              <button
                type="button"
                onClick={addSubservice}
                className="bg-purple-500 text-white p-2 rounded-md hover:bg-purple-600"
              >
                <FiPlus />
              </button>
            </div>
          </div>

          {/* Upload Image */}
          <div className="my-2">
            <ProductImages
              onImageUpload={(image) => browserSubServiceImage(image, index)}
            />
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
