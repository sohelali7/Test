import { Button, InputField } from "@/components";
import {
  IDiscountDataPayload,
  IDiscountDataResponseData,
  useAddLimitedEditionMutation,
  useUploadImagesToS3Mutation,
} from "@/services";
import { IApiError } from "@/utils";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { useRef, useState } from "react";
import Image from "next/image";

interface DropdownModalContentProps {
  selected: string;
  onCancel: () => void;
  onConfirm: () => void;
  onChange: (value: string) => void;
}

export const formatTimeToBackend = (time?: string): string => {
  if (!time?.trim()) return "00:00:00";

  const [hours, minutes] = time.trim().split(":");

  return `${hours?.padStart(2, "0") || "00"}:${
    minutes?.padStart(2, "0") || "00"
  }:00`;
};

export function DropdownModalContent({
  onCancel,
  onConfirm,
}: DropdownModalContentProps) {
  const [selectBarImage, setSelectBarImage] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpdateSuccess = (data: IDiscountDataResponseData) => {
    toast.success(data.message);
    onConfirm();
  };

  const handleUpdateError = (error: IApiError) => {
    toast.error(error.message);
  };

  const { onCreateOffer } = useAddLimitedEditionMutation({
    onSuccessCallback: handleUpdateSuccess,
    onErrorCallback: handleUpdateError,
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IDiscountDataPayload>();

  const { onUploadImages } = useUploadImagesToS3Mutation({
    onSuccessCallback: (uploadedUrls) => {
      setSelectBarImage(uploadedUrls[0]);
    },
    onErrorCallback: (err) => {
      console.error("Error uploading images:", err.message);
    },
  });

  const handleBarcodeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      if (!file.type.startsWith("image/"))
        return alert("Please select a valid image.");
      if (file.size > 1 * 1024 * 1024)
        return alert("File size exceeds 1MB limit.");

      const formData = new FormData();
      formData.append("gallery", file);
      onUploadImages(formData);
    }
  };

  const handleFakeInputClick = () => {
    fileInputRef.current?.click();
  };

  const onSubmit = (formData: IDiscountDataPayload) => {
    const payload: IDiscountDataPayload = {
      name: formData.name,
      subtitle: formData.subtitle,
      description: formData.description,
      discount: formData.discount,
      time: formatTimeToBackend(formData?.time),
      image: selectBarImage || "",
    };
    console.log(payload);
    onCreateOffer(payload);
  };

  const handleTimeInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\D/g, "");
    if (rawValue.length <= 2) e.target.value = rawValue;
    else if (rawValue.length <= 4)
      e.target.value = `${rawValue.slice(0, 2)}:${rawValue.slice(2)}`;
    else e.target.value = `${rawValue.slice(0, 2)}:${rawValue.slice(2, 4)}`;
  };

  return (
    <form
      className="space-y-4 h-[65vh] overflow-y-scroll scrollbar-hide 2xl:p-6 "
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          label="Title"
          type="text"
          {...register("name", { required: "name is required" })}
        />
        {errors.name && (
          <p className="text-red-500 text-sm">{errors.name.message}</p>
        )}

        <InputField
          label="Sub Title"
          type="text"
          {...register("subtitle", { required: "subtitle is required" })}
        />
        {errors.subtitle && (
          <p className="text-red-500 text-sm">{errors.subtitle.message}</p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField
          label="Offer Time (HH - MM)"
          type="text"
          maxLength={7}
          placeholder="e.g. 02 - 30"
          {...register("time")}
          onChange={handleTimeInputChange}
        />
        {errors.time && (
          <p className="text-red-500 text-sm">{errors.time.message}</p>
        )}
        <InputField
          label="Discount (%)"
          type="text"
          {...register("discount", { required: "Discount is required" })}
        />
        {errors.discount && (
          <p className="text-red-500 text-sm">{errors.discount.message}</p>
        )}
      </div>

      <div>
        <label className="block text-gray-700 mb-1 text-[1rem] 2xl:text-[1.1vw] 2xl:py-[.7vw] ">
          Description
        </label>
        <textarea
          {...register("description", { required: "Description is required" })}
          rows={4}
          className="w-full border border-gray-500 rounded px-3 py-2 text-[1rem] 2xl:text-[1.1vw] "
          placeholder="Enter description"
        />
        {errors.description && (
          <p className="text-red-500 text-sm">{errors.description.message}</p>
        )}

        <div>
          {selectBarImage ? (
            <div className="flex items-center gap-4 mb-2">
              <div className="w-[11rem]">
                <Image
                  src={selectBarImage}
                  alt="Barcode"
                  width={100}
                  height={100}
                  className="w-full h-full object-contain border p-3 rounded"
                />
              </div>
            </div>
          ) : (
            <div className="relative">
              <div className="relative">
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  onChange={handleBarcodeUpload}
                  className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer "
                />

                <InputField
                  name=""
                  label="Barcode"
                  type="text"
                  placeholder="Upload"
                  readOnly
                  onClick={handleFakeInputClick}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-center gap-3 2xl:py-[1vw] ">
        <Button
          variant="btnbackgroundpurple"
          title="Cancel"
          onClick={onCancel}
          widthClass="w-[8rem] 2xl:w-[9vw]"
          heightClass="2xl:w-[5vw]"
          customeclass="bg-gray-300 hover:bg-gray-400"
        />
        <Button
          variant="purple"
          title="Add"
          type="submit"
          widthClass="w-[8rem] 2xl:w-[9vw]"
          heightClass="2xl:w-[5vw]"
          customeclass="bg-blue-600 hover:bg-blue-700 text-white"
        />
      </div>
    </form>
  );
}
