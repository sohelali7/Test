import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";

import { useUploadImagesToS3Mutation } from "@/services/apis/clients/community-client/query-hooks/useUploadImagesToS3Mutation";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import { ProductFormData } from "@/services";

export interface IProductImageUploaderProps {
  onImageUpload: (image: string) => void;
  formData?: ProductFormData;
  selectImage: string[];
  setSelectImage: React.Dispatch<React.SetStateAction<string[]>>;
}
/**
 * ProductImages Component
 *
 * This component allows users to upload an image for a product.
 * It supports drag-and-drop functionality and previews the uploaded image.
 *
 * @component
 * @param {ProductImageUploaderProps} props - The component props.
 * @returns {JSX.Element} The rendered component.
 */
export const ProductImages: React.FC<IProductImageUploaderProps> = ({
  formData,
  onImageUpload,
  selectImage,
}) => {
  /** State to store the uploaded image URL */
  const [productImage, setProductImage] = useState<string | null>(
    selectImage ? selectImage[0] : null
  );
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedImage, setSelectedImage] = useState(
    formData?.gallery?.[0] || ""
  );

  useEffect(() => {
    if (selectImage && selectImage.length > 0) {
      setProductImage(selectImage[0]);
      setSelectedImage(selectImage[0]);
      setCurrentIndex(0);
    }
  }, [selectImage]);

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

  const handleNext = () => {
    if (selectImage && currentIndex < selectImage.length - 1) {
      const newIndex = currentIndex + 1;
      setCurrentIndex(newIndex);
      setSelectedImage(selectImage[newIndex]);
    }
  };

  const handlePrevious = () => {
    if (selectImage && currentIndex > 0) {
      const newIndex = currentIndex - 1;
      setCurrentIndex(newIndex);
      setSelectedImage(selectImage[newIndex]);
    }
  };

  return (
    <div className="shadow-lg rounded-lg bg-white p-4 2xl:p-[2vw]">
      <div className="border border-dashed text-priceColor bg-gray-50 border-gray-400 p-6 rounded-lg text-center">
        {/* Display uploaded image or placeholder text */}

        {productImage ? (
          <div className="flex flex-col md:flex-row-reverse justify-around items-center lg:w-full my-4">
            {/* Thumbnail navigation ONLY if multiple images */}
            {selectImage.length > 1 && (
              <div className="flex flex-row md:flex-col justify-center gap-2 mt-4">
                {/* Up Arrow */}
                <div className="flex justify-center items-center">
                  <button
                    onClick={handlePrevious}
                    disabled={currentIndex === 0}
                  >
                    <IoIosArrowUp
                      color="gray"
                      className="w-5 h-5 2xl:w-[3vw] 2xl:h-[2vw]"
                    />
                  </button>
                </div>

                {/* Thumbnails */}
                {selectImage.map((img, index) => (
                  <div key={index} className="h-16 w-full 2xl:h-[4vw]">
                    <Image
                      src={img}
                      alt={`Thumbnail ${index + 1}`}
                      width={300}
                      height={150}
                      className={`w-full h-full border object-contain ${
                        selectedImage === img
                          ? "border-green-500"
                          : "border-gray-300"
                      } cursor-pointer`}
                      onClick={() => {
                        setCurrentIndex(index);
                        setSelectedImage(img);
                      }}
                    />
                  </div>
                ))}

                {/* Down Arrow */}
                <div className="flex justify-center items-center">
                  <button
                    onClick={handleNext}
                    disabled={currentIndex === selectImage.length - 1}
                  >
                    <IoIosArrowDown
                      color="gray"
                      className="w-5 h-5 2xl:w-[3vw] 2xl:h-[2vw]"
                    />
                  </button>
                </div>
              </div>
            )}

            {/* Main Product Image */}
            <div className="h-[20rem] w-full 2xl:h-[12vw]">
              <Image
                src={selectedImage}
                alt="Selected Product"
                width={150}
                height={150}
                className="w-full h-full object-contain 2xl:text-[1vw] text-[1rem] "
              />
            </div>
          </div>
        ) : (
          <p className="2xl:text-[1.2vw]">
            Drag & drop an image or click to upload
          </p>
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

          {/* Button to Trigger File Input */}
          <div
            className="bg-purple-200 px-4 py-2 2xl:px-[1.5vw] text-lg 2xl:text-[1.2vw] 2xl:py-[1vw] rounded-lg text-purple-500 text-[1rem] cursor-pointer"
            onClick={() => fileInputRef.current?.click()} // file input click
          >
            <span>Add Image</span>
          </div>
        </div>
      </div>
    </div>
  );
};
