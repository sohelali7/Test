"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useUploadImagesToS3Mutation } from "@/services/apis/clients/community-client/query-hooks/useUploadImagesToS3Mutation";
import { UploadIcon } from "@/features/icons";

type ProductImageUploaderProps = {
  onImageUpload: (url: string) => void;
  showImage?: string;
};

export const ProductImages: React.FC<ProductImageUploaderProps> = ({
  onImageUpload,
  showImage,
}) => {
  const [productImage, setProductImage] = useState<string | null>(
    showImage || ""
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (showImage) {
      setProductImage(showImage);
    }
  }, [showImage]);

  const { onUploadImages } = useUploadImagesToS3Mutation({
    onSuccessCallback: (uploadedUrls) => {
      onImageUpload(uploadedUrls[0]);
      setProductImage(uploadedUrls[0]);
    },
    onErrorCallback: (err) => {
      console.error("Error uploading images:", err.message);
    },
  });

  const processFiles = (files: File[]) => {
    const validImages = files.filter((file) => file.type.startsWith("image/"));
    const exceededSize = validImages.some(
      (file) => file.size > 1 * 1024 * 1024
    );

    if (exceededSize) {
      alert("File size exceeds the 1MB limit. Please select smaller files.");
      return;
    }

    if (validImages.length > 0) {
      const formData = new FormData();
      validImages.forEach((file) => {
        formData.append("gallery", file);
      });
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
    <div className="rounded-lg bg-white p-4">
      <div className="flex flex-col lg:flex-row justify-between items-center border border-dashed text-priceColor bg-gray-50 border-gray-400 p-6 rounded-lg text-center">
        {!productImage && (
          <div className="bg-[#E0F7FA] p-3 2xl:p-[1.3vw] rounded-lg ">
            <UploadIcon customSize="text-cyan-600 text-2xl 2xl:w-[1.2vw] 2xl:h-[1.2vw]" />
          </div>
        )}

        {/* Image left aligned */}
        {productImage ? (
          <div className="flex justify-start w-full">
            <Image
              src={productImage}
              alt="Product"
              width={200}
              height={200}
              className="h-auto"
            />
          </div>
        ) : (
          <p className="text-lg 2xl:text-[1.2vw] 2xl:py-[2vw] ">
            Drag & drop an image or click to upload
          </p>
        )}

        <div className="flex justify-center items-center mt-2">
          <input
            type="file"
            accept="image/*"
            className="hidden"
            ref={fileInputRef}
            onChange={handleBrowseFiles}
          />
          <div
            className="bg-purple-200 px-4 py-2 2xl:px-[1.5vw] text-lg 2xl:text-[1.2vw] 2xl:py-[1vw] cursor-pointer rounded-lg text-purple-500 "
            onClick={() => fileInputRef.current?.click()}
          >
            <span>Upload</span>
          </div>
        </div>
      </div>
    </div>
  );
};
