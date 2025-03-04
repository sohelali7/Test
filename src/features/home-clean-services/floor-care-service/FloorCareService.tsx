"use client";

import { Button, Rating } from "@/components";
import { HeartIcon } from "@/features/icons";
import Image from "next/image";
import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";
import { RiShoppingBag3Fill } from "react-icons/ri";
import { products } from "@/constants";
import { useState } from "react";

export function FloorCareService() {
  const [selectedImage, setSelectedImage] = useState(products.images[0]);
  const [productData, setProductData] = useState({ ...products, quantity: 1 });

  // Calculate subtotal price
  const subtotal: number = productData.price * productData.quantity;
  console.log(subtotal);
  // Apply discount

  // Function to update quantity
  const updateQuantity = (change: number) => {
    setProductData((prevProduct) => ({
      ...prevProduct,
      quantity: Math.max(1, prevProduct.quantity + change),
    }));
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Images Section */}
      <div className="flex flex-col md:flex-row-reverse justify-around items-center lg:w-1/2">
        <div className="">
          <Image
            src={selectedImage}
            alt={productData.name}
            width={500}
            height={400}
            className="w-full max-w-md object-contain h-[70vh]"
          />
        </div>
        <div className="flex flex-row md:flex-col absolute left-[3%] justify-center gap-2 mt-4">
          {products.images.map((img, index) => (
            <div key={index} className="h-16 w-full 2xl:h-[4vw]">
              <Image
                src={img}
                alt="Thumbnail"
                width={300}
                height={150}
                className={`w-full h-full border object-contain ${
                  selectedImage === img ? "border-green-500" : "border-gray-300"
                } cursor-pointer`}
                onClick={() => setSelectedImage(img)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Product Info Section */}
      <div className="lg:w-1/2 space-y-4">
        <div className="flex items-center gap-4">
          <h1 className="text-[1.2rem] 2xl:text-[1.8vw] font-bold">
            {productData.name}
          </h1>
        </div>
        <div className="flex flex-row items-center gap-4">
          <div className="flex items-center">
            <div className="mb-1">
              <Rating rating={products.rating} />
            </div>
            <p className="px-4 text-priceColor text-[1rem] 2xl:text-[1.2vw]">
              {products.review}
              <span className="pl-2 text-[1rem] 2xl:text-[1.2vw] text-priceColor">
                Review
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center ">
          <p className="font-semibold text-purple-500 text-[1.2rem] 2xl:text-[1.5vw]">
            ${productData.price.toFixed(2)}
            <span className="text-[1.2rem] 2xl:text-[1.5vw]">
              per square foot
            </span>
          </p>
        </div>

        <p className="text-priceColor text-[1.2rem] 2xl:text-[1.2vw]">
          {productData.description}
        </p>

        <div className="flex flex-row justify-start items-center gap-5">
          {/* Quantity Selector */}
          <div className="flex justify-center 2xl:p-2 p-[.3rem] items-center gap-2 border-2 border-lightGray rounded-full">
            <div
              className="inline-flex justify-center items-center gap-x-2 p-2 text-[1.2rem] font-medium rounded-full bg-gray text-gray-800 shadow-sm hover:bg-gray-50 focus:outline-none"
              onClick={() => updateQuantity(-1)}
              aria-label="Decrease"
            >
              <AiOutlineMinus className="w-[1.3rem] h-[1.3rem]" />
            </div>
            <div className="text-[1.2rem] px-3 2xl:px-[0.7vw]">
              {productData.quantity}
            </div>
            <div
              className="inline-flex justify-center items-center gap-x-2 p-2 text-[1.2rem] font-medium rounded-full bg-gray text-gray-800 shadow-sm hover:bg-gray-50 focus:outline-none"
              onClick={() => updateQuantity(1)}
              aria-label="Increase"
            >
              <AiOutlinePlus className="w-[1.3rem] h-[1.3rem]" />
            </div>
          </div>

          {/* Add to Cart Button */}
          <Button customeclass=""
            variant="teal"
            title="Add to Cart"
            widthClass="w-[40%]"
            leftIcon={<RiShoppingBag3Fill size={20} fill="#ffff" />}
          />

          {/* Wishlist Button */}
          <div className="bg-[#e4f7f7] rounded-full p-3">
            <HeartIcon fill="#1dc4c4" customSize=""/>
          </div>
        </div>

        {/* Categories and Tags */}
        <p className="text-black font-semibold text-[1rem] 2xl:text-[1.2vw]">
          Category:{" "}
          <span className="text-priceColor">
            {productData.categories.join(", ")}
          </span>
        </p>
      </div>
    </div>
  );
}
