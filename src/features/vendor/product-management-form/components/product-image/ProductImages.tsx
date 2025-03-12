import React, { useState, useRef } from "react";
import Image from "next/image";
import { IProductImageUploaderProps } from "@/constants";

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
  onImageUpload,
}) => {
  /** State to store the uploaded image URL */
  const [productImage, setProductImage] = useState<string | null>(null);

  /** Reference for the file input element */
  const fileInputRef = useRef<HTMLInputElement>(null);

  /**
   * Handles the image upload event, generates a preview URL, and updates state.
   *
   * @param {React.ChangeEvent<HTMLInputElement>} event - The file input change event.
   */
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      const imageUrl = URL.createObjectURL(file);
      setProductImage(imageUrl);
      onImageUpload(imageUrl);
    }
  };

  return (
    <div className="shadow-lg rounded-lg bg-white p-4">
      <div className="border border-dashed text-priceColor bg-gray-50 border-gray-400 p-6 rounded-lg text-center">
        {/* Display uploaded image or placeholder text */}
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
            onChange={handleImageUpload}
          />

          {/* Button to Trigger File Input */}
          <div
            className="bg-purple-200 px-4 py-2 rounded-lg text-purple-500 text-[1rem] 2xl:text-[1vw] cursor-pointer"
            onClick={() => fileInputRef.current?.click()} // Triggers file input click
          >
            <span>Add Image</span>
          </div>
        </div>
      </div>
    </div>
  );
};
