import { InputField } from "@/components";

import Image from "next/image";

import { ProductFormData, useUploadImagesToS3Mutation } from "@/services";

import { useRef } from "react";
import { FieldErrors } from "react-hook-form";

interface InventoryStockProps {
  handleChange: (field: string, value: string | number | boolean) => void;
  stockQuantity: number;
  lowStockAlert: number;
  formData?: ProductFormData;
  setSelectBarImage: React.Dispatch<React.SetStateAction<string>>;
  selectBarImage: string;
  errors?: FieldErrors<ProductFormData>;
}

export const InventoryStock: React.FC<InventoryStockProps> = ({
  handleChange,
  stockQuantity, 
  lowStockAlert,
  formData,
  setSelectBarImage,
  selectBarImage,
  errors,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  // Trigger hidden file input click
  const handleFakeInputClick = () => {
    fileInputRef.current?.click();
  };
  
  const { onUploadImages } = useUploadImagesToS3Mutation({
    onSuccessCallback: (uploadedUrls) => {
      // Update the displayed images with the URLs returned from S3
      setSelectBarImage(uploadedUrls[0]);
    },
    onErrorCallback: (err) => {
      console.error("Error uploading images:", err.message);
    },
  });
  const processFiles = (files: File[]) => {
    const validImages = files.filter((file) => file.type.startsWith("image/"));
    // Check if any valid image exceeds the 1MB size limit
    const exceededSize = validImages.some(
      (file) => file.size > 1 * 1024 * 1024
    ); // 1MB = 1 * 1024 * 1024 bytes

    if (exceededSize) {
      alert("File size exceeds the 1MB limit. Please select smaller files.");
      return; // Exit the function if a file exceeds the size limit
    }

    if (validImages.length > 0) {
      const formData = new FormData();
      validImages.forEach((file) => {
        formData.append("gallery", file); // Append each file to the form data
      });

      // Trigger the mutation to upload images
      onUploadImages(formData);
    }
  };
  const handleBrowseFiles = (e: React.ChangeEvent<HTMLInputElement>): void => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      processFiles(selectedFiles);
    }
  };

  return (
    <div className="shadow-lg rounded-lg bg-white p-4 2xl:p-[2vw]">
      <h2 className="text-[1.1rem] 2xl:text-[1.3vw] font-bold mb-1">
        Inventory & Stock
      </h2>

      {/* Stock Quantity & Low Stock Alert */}
      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <InputField
            name="stockQuantity"
            label="Stock Quantity"
            type="text"
            value={String(stockQuantity)}
            placeholder="0"
            onChange={(e) => {
              const value = e.target.value;
              if (/^\d*$/.test(value)) {
                handleChange("stockQuantity", value === "" ? 0 : Number(value));
              }
            }}
          />
          {errors?.stockQuantity && (
            <p className="text-red-600 text-sm 2xl:text-[1.1vw] mt-1">
              {errors.stockQuantity.message}
            </p>
          )}
        </div>
        <div>
          <InputField
            name="lowStockAlert"
            label="Low Stock Alert"
            type="text"
            value={String(lowStockAlert)}
            placeholder="0"
            onChange={(e) => {
              const value = e.target.value;
              if (/^\d*$/.test(value)) {
                handleChange("lowStockAlert", value === "" ? 0 : Number(value));
              }
            }}
          />
          {errors?.lowStockAlert && (
            <p className="text-red-600 text-sm 2xl:text-[1.1vw] mt-1">
              {errors.lowStockAlert.message}
            </p>
          )}
        </div>
      </div>

      {/* Manage Stock & Barcode/QR Code */}
      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <InputField
            name="manageStock"
            label="Manage Stock"
            type="text"
            required
            value={String(formData?.manageStock ?? "")}
            onChange={(e) => handleChange("manageStock", e.target.value)}
          />
          {errors?.manageStock && (
            <p className="text-red-600 text-sm 2xl:text-[1.1vw] mt-1">
              {errors.manageStock.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-gray-600 text-[1rem] 2xl:text-[1.1vw] mb-2 2xl:my-[0.4vw]">
            Barcode / QR Code
          </label>

          {selectBarImage ? (
            <div className="flex items-center gap-4 mb-2  ">
              <div className="w-[11rem]  ">
                <Image
                  src={selectBarImage}
                  alt="Barcode"
                  width={100}
                  height={100}
                  className="w-full h-full object-contain border p-3 rounded text-[1rem] 2xl:text-[1.1vw] "
                />
              </div>
              <button
                type="button"
                onClick={() => setSelectBarImage("")}
                className="text-red-500 hover:underline flex justify-end items-end text-[1rem] 2xl:text-[1.1vw] "
              >
                Replace
              </button>
            </div>
          ) : (
            <div className="relative">
              {/* Hidden actual file input */}
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleBrowseFiles}
                className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
              />

              {/* Fake input that looks like text input */}
              <input
                type="text"
                readOnly
                onClick={handleFakeInputClick}
                placeholder="Upload"
                className="w-full 2xl:text-[1.1vw] 2xl:h-[3vw] border  placeholder:text-blue-500 
                 border-gray-500 rounded px-3 py-2 cursor-pointer"
              />
            </div>
          )}
          {errors?.barcode && (
            <p className="text-red-600 text-sm 2xl:text-[1.1vw] mt-1">
              {errors.barcode.message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
