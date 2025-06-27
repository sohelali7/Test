"use client";
import { InputField } from "@/components";
import {
  UseFormRegister,
  FieldErrors,
  useFieldArray,
  Control,
  UseFormSetValue,
  useWatch,
  UseFormGetValues,
} from "react-hook-form";
import { ProductImages } from "../product-image";
import { FiPlus, FiMinus } from "react-icons/fi";
import { ICreateServicesPayload } from "@/services";
import { AddPackages } from "../add-packages";
import { useEffect } from "react";

type Props = {
  register: UseFormRegister<ICreateServicesPayload>;
  errors: FieldErrors<ICreateServicesPayload>;
  setValue: UseFormSetValue<ICreateServicesPayload>;
  getValues: UseFormGetValues<ICreateServicesPayload>; // ✅ added
  control: Control<ICreateServicesPayload>;
  browserSubServiceImage: (image: string, index: number) => void;
  browserPackagesImage: (
    image: string,
    subIndex: number,
    pkgIndex: number
  ) => void;
};

export const SubService: React.FC<Props> = ({
  register,
  errors,
  control,
  setValue,
  getValues,
  browserSubServiceImage,
  browserPackagesImage,
}) => {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "subservices",
  });

  useWatch({
    control,
    name: "subservices",
  });

  // Hydrate nested packages if not already hydrated
  useEffect(() => {
    const subservices = getValues("subservices");

    fields.forEach((field, index) => {
      const formSub = subservices?.[index];
      const formPackages = formSub?.packages;

      const hasFieldPackages =
        Array.isArray(field.packages) && field.packages.length > 0;
      const hasFormPackages =
        Array.isArray(formPackages) && formPackages.length > 0;

      if (!hasFieldPackages && hasFormPackages) {
        setValue(`subservices.${index}.packages`, formPackages); // formPackages is defined
      }
    });
  }, [fields, getValues, setValue]);

  // ✅ Add new subservice
  const addSubservice = () => {
    append({
      id: "",
      name: "",
      image: "",
      packages: [
        {
          id: "",
          name: "",
          price: 0,
          duration: "",
          description: "",
          image: "",
          rating: 0,
          priceType: "flat",
        },
      ],
    });
  };

  return (
    <>
      {fields.map((field, index) => {
        const subErrors = errors?.subservices?.[index];

        return (
          <div
            key={field.id}
            className="shadow-lg rounded-lg bg-white p-4 2xl:p-[2vw] mb-4"
          >
            <div className="flex justify-between items-center pb-2 mb-4">
              <h2 className="text-lg font-semibold mb-4 2xl:text-[1.3vw]">
                Sub Service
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
                  onClick={addSubservice}
                  className="bg-purple-500 text-white p-2 rounded-md hover:bg-purple-600"
                >
                  <FiPlus className="2xl:w-[1.8vw] 2xl:h-[1.8vw]" />
                </button>
              </div>
            </div>

            {/* Subservice Image */}
            <div className="my-2">
              <ProductImages
                showImage={field.image}
                onImageUpload={(image) => {
                  browserSubServiceImage(image, index);
                  setValue(`subservices.${index}.image`, image);
                }}
              />
              {subErrors?.image && (
                <p className="text-red-500 text-sm">
                  {subErrors.image.message}
                </p>
              )}
            </div>

            {/* Subservice Name */}
            <div className="grid grid-cols-1 gap-4 px-4">
              <InputField
                label="Subservice Name"
                type="text"
                {...register(`subservices.${index}.name`, {
                  required: "Subservice name is required",
                })}
              />
              {subErrors?.name && (
                <p className="text-red-500 text-sm">{subErrors.name.message}</p>
              )}
            </div>

            {/* Packages Section */}
            <div className="mt-4">
              <AddPackages
                register={register}
                control={control}
                errors={errors}
                setValue={setValue}
                subIndex={index}
                browserPackagesImage={(image, _subIndex, pkgIndex) =>
                  browserPackagesImage(image, index, pkgIndex)
                }
              />
            </div>
          </div>
        );
      })}
    </>
  );
};
