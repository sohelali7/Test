import React, { useState, useRef } from "react";
import Image from "next/image";

interface ProductImageUploaderProps {
  onImageUpload: (image: string) => void;
}

export const ProductImages: React.FC<ProductImageUploaderProps> = ({
  onImageUpload,
}) => {
  const [productImage, setProductImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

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
        <div className=" flex justify-center items-center mt-2">
          <input
            type="file" 
            accept="image/*"
            className="hidden"
            ref={fileInputRef}
            onChange={handleImageUpload}
          />

          {/* div to Trigger File Input */}
          <div
            className=" bg-purple-200 px-4 py-2 rounded-lg text-purple-500 text-[1rem] 2xl:text-[1vw] "
            onClick={() => fileInputRef.current?.click()} // Clicking input file
          >
            <span>Add Image</span>
          </div>
        </div>
      </div>
    </div>
  );
};
