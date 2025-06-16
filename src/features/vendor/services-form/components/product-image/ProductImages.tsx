"use client";

import { useState, useRef } from "react";
import Image from "next/image";
// import { ProductImageUploaderProps } from "@/constants/services";
import { useUploadImagesToS3Mutation } from "@/services/apis/clients/community-client/query-hooks/useUploadImagesToS3Mutation";
import { UploadIcon } from "@/features/icons";

/**
 * Component for uploading and displaying product images.
 *
 * @param {Object} props - Component props.
 * @param {function} props.onImageUpload - Callback function to handle the uploaded image.
 */
type ProductImageUploaderProps = {
  onImageUpload: (url: string) => void;
  showImage?: string;
};
export const ProductImages: React.FC<ProductImageUploaderProps> = ({
  onImageUpload,
  showImage,
}) => {
  const [productImage, setProductImage] = useState<string | null>(
    showImage || null
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { onUploadImages } = useUploadImagesToS3Mutation({
    onSuccessCallback: (uploadedUrls) => {
      // Update the displayed images with the URLs returned from S3
      onImageUpload(uploadedUrls[0]);
      setProductImage(uploadedUrls[0]);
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
    <div className=" rounded-lg bg-white p-4">
      <div className="flex flex-col lg:flex-row justify-between items-center border border-dashed text-priceColor bg-gray-50 border-gray-400 p-6 rounded-lg text-center">
        <div className="bg-[#E0F7FA] p-3 rounded-lg">
          <UploadIcon customSize="text-cyan-600 text-2xl" />
        </div>
        {productImage ? (
          <Image
            src={productImage}
            alt="Product"
            width={200}
            height={200}
            className="mx-auto"
          />
        ) : (
          <p>Drag & drop an image or click to upload</p>
        )}

        {/* Hidden Input for Image Upload */}
        <div className="flex justify-center items-center mt-2">
          <input
            type="file"
            accept="image/*"
            className="hidden"
            ref={fileInputRef}
            onChange={handleBrowseFiles}
          />

          {/* Div to Trigger File Input */}
          <div
            className="bg-purple-200 px-4 py-2 cursor-pointer rounded-lg text-purple-500 text-[1rem] 2xl:text-[1vw]"
            onClick={() => fileInputRef.current?.click()} // Clicking input file
          >
            <span>Upload</span>
          </div>
        </div>
      </div>
    </div>
  );
};
