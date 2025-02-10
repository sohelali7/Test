"use client";
import { useState } from "react";
import Image from "next/image";
import { product } from "@/constants/product-details-hero";
import { Button } from "@/components";
import { RiShoppingBag3Fill } from "react-icons/ri";
import {
  FacebookIcon,
  HeartIcon,
  InstagramIcon,
  PinterestIcon,
  TwitterIcon,
} from "@/features/icons";
import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";

export function ProductDetailsHero() {
  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [productData, setProductData] = useState({ ...product, quantity: 1 });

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
        <div>
          <Image
            src={selectedImage}
            alt={productData.name}
            width={500}
            height={400}
            className="w-full max-w-md object-contain h-[70vh]"
          />
        </div>
        <div className="flex flex-row md:flex-col justify-center gap-2 mt-4">
          {product.images.map((img, index) => (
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
          <p className="text-green-600 bg-green-100 rounded-md p-1 text-[1.2rem] 2xl:text-[1vw]">
            {productData.stockStatus}
          </p>
          <h1>{/* <Rating rating={Math.round(product.rating)} /> */}</h1>
        </div>

        <div className="flex items-center gap-2">
          <span className="line-through text-priceColor text-[1.2rem] 2xl:text-[1.5vw]">
            ${productData.oldPrice.toFixed(2)}
          </span>
          <span className="font-semibold text-purple-500 text-[1.2rem] 2xl:text-[1.5vw]">
            ${productData.price.toFixed(2)}
          </span>
          <span className="text-red-500 bg-red-50 px-2 2xl:p-[0.5vw] py-1 rounded-xl text-[1.2rem] 2xl:text-[1.2vw]">
            {productData.discount}% OFF
          </span>
        </div>

        <p className="text-gray-300 text-[1.2rem] 2xl:text-[1.2vw]">
          SKU: {productData.sku}
        </p>

        <div className="flex md:justify-between justify-start flex-col md:flex-row space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-gray-700 text-[1.2rem] 2xl:text-[1.2vw]">
              Brand: {productData.brand.name}
            </span>
            <div>
              <Image
                src={productData.brand.logo}
                alt={productData.brand.name}
                width={100}
                height={100}
                className="2xl:w-[6rem] 2xl:h-[6rem] w-12 h-8"
              />
            </div>
          </div>
          {/* Share Icons */}
          <div className="flex items-center gap-4">
            <span className="text-gray-700 text-[1.2rem] 2xl:text-[1.2vw]">
              Share item:
            </span>
            <FacebookIcon width={20} />
            <TwitterIcon fill="black" width={20} />
            <PinterestIcon fill="black" width={20} />
            <InstagramIcon fill="black" width={20} />
          </div>
        </div>

        <p className="text-priceColor text-[1.2rem] 2xl:text-[1.2vw]">
          {productData.description}
        </p>

        <div className="flex flex-row justify-center items-center gap-5">
          {/* Quantity Selector */}
          <div className="flex justify-center 2xl:p-2 p-[.5rem] items-center gap-2 border-2 border-lightGray rounded-2xl">
            <button
              className="inline-flex justify-center items-center gap-x-2 p-2 text-[1.2rem] font-medium rounded-full bg-gray text-gray-800 shadow-sm hover:bg-gray-50 focus:outline-none"
              onClick={() => updateQuantity(-1)}
              aria-label="Decrease"
            >
              <AiOutlineMinus className="w-[1.3rem] h-[1.3rem]" />
            </button>
            <div className="text-[1.2rem] px-2">{productData.quantity}</div>
            <button
              className="inline-flex justify-center items-center gap-x-2 p-2 text-[1.2rem] font-medium rounded-full bg-gray text-gray-800 shadow-sm hover:bg-gray-50 focus:outline-none"
              onClick={() => updateQuantity(1)}
              aria-label="Increase"
            >
              <AiOutlinePlus className="w-[1.3rem] h-[1.3rem]" />
            </button>
          </div>

          {/* Add to Cart Button */}
          <Button
            variant="teal"
            title="Add to Cart"
            widthClass="w-[40%]"
            leftIcon={<RiShoppingBag3Fill size={20} fill="#ffff" />}
          />

          {/* Wishlist Button */}
          <div className="bg-[#e4f7f7] rounded-full p-3">
            <HeartIcon fill="#1dc4c4" />
          </div>
        </div>

        {/* Categories and Tags */}
        <p className="text-black font-semibold text-[1rem] 2xl:text-[1.2vw]">
          Category:{" "}
          <span className="text-priceColor">
            {productData.categories.join(", ")}
          </span>
        </p>
        <p className="text-black font-semibold text-[1rem] 2xl:text-[1.2vw]">
          Tags:{" "}
          <span className="text-priceColor">{productData.tags.join(", ")}</span>
        </p>
      </div>
    </div>
  );
}
