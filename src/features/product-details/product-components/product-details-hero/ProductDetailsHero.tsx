"use client";
import { useState } from "react";
import Image from "next/image";
import { product } from "@/constants/product-details-hero";
import { Icons } from "@/constants/product-details-hero";
import { Button, Rating } from "@/components";
import { RiShoppingBag3Fill } from "react-icons/ri";
import { HeartIcon } from "@/features/icons";
import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";

export function ProductDetailsHero() {
  // State to manage selected image
  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  // State to manage product details including quantity
  const [productData, setProductData] = useState({ ...product, quantity: 1 });

  // Calculate subtotal price
  const subtotal: number = productData.price * productData.quantity;
  console.log(subtotal);

  // Function to update quantity with min limit of 1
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
        {/* Main product image */}
        <div>
          <Image
            src={selectedImage}
            alt={productData.name}
            width={500}
            height={400}
            className="w-full max-w-md object-contain h-[70vh]"
          />
        </div>
        {/* Thumbnail images */}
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
        {/* Product Name and Stock Status */}
        <div className="flex items-center gap-4">
          <h1 className="text-[1.2rem] 2xl:text-[1.8vw] font-bold">
            {productData.name}
          </h1>
          <p className="text-green-600 bg-green-100 rounded-md p-1 text-[1.2rem] 2xl:text-[1vw]">
            {productData.stockStatus}
          </p>
        </div>
        {/* Rating and SKU */}
        <div className="flex flex-row items-center gap-4">
          <div className="flex items-center">
            <div className="mb-1">
              <Rating rating={product.rating} />
            </div>
            <p className="px-4 text-priceColor text-[1rem] 2xl:text-[1.2vw]">
              {product.review} <span className="pl-2">Review</span>
            </p>
          </div>
          <p className="text-priceColor text-[1rem] 2xl:text-[1.2vw]">
            SKU: {productData.sku}
          </p>
        </div>

        {/* Pricing Section */}
        <div className="flex items-center gap-2">
          <span className="line-through text-priceColor text-[1rem] 2xl:text-[1.2vw]">
            ${productData.oldPrice.toFixed(2)}
          </span>
          <span className="font-semibold text-purple-500 text-[1rem] 2xl:text-[1.2vw]">
            ${productData.price.toFixed(2)}
          </span>
          <span className="text-red-500 text-[1rem] 2xl:text-[1vw] bg-red-50 px-2 py-1 rounded-xl">
            {productData.discount}% OFF
          </span>
        </div>

        {/* Brand Info */}
        <div className="flex md:justify-between justify-start flex-col md:flex-row space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-[1rem] 2xl:text-[1.2vw]">Brand:</span>
            <Image
              src={productData.brand.logo}
              alt={""}
              width={100}
              height={100}
            />
          </div>
          {/* Share Icons */}
          <div className="flex items-center gap-2">
            <span className="text-[1rem] 2xl:text-[1.2vw]">Share item:</span>
            {Icons.map((icon, index) => {
              const IconComponent = icon.component;
              return (
                <div
                  key={index}
                  className="p-[0.7rem] rounded-full bg-teal-500"
                >
                  <IconComponent {...icon.props} />
                </div>
              );
            })}
          </div>
        </div>

        {/* Product Description */}
        <p className="text-priceColor text-[1rem] 2xl:text-[1.2vw]">
          {productData.description}
        </p>

        {/* Quantity and Buttons */}
        <div className="flex flex-row justify-start items-center gap-5">
          {/* Quantity Selector */}
          <div className="flex items-center gap-2 border-2 border-lightGray rounded-full p-[.4rem] 2xl:p-[0.5vw]">
            <div onClick={() => updateQuantity(-1)} aria-label="Decrease">
              <AiOutlineMinus className="w-[1.3rem] h-[1.3rem] 2xl:w-[1vw] bg-gray rounded-full" />
            </div>
            <div>{productData.quantity}</div>
            <div onClick={() => updateQuantity(1)} aria-label="Increase">
              <AiOutlinePlus className="w-[1.3rem] h-[1.3rem] bg-gray rounded-full" />
            </div>
          </div>

          {/* Add to Cart Button */}
          <Button
            variant="teal"
            title="Add to Cart"
            leftIcon={<RiShoppingBag3Fill size={20} fill="#ffff" />}
          />

          {/* Wishlist Button */}
          <div className="bg-[#e4f7f7] rounded-full p-3">
            <HeartIcon
              fill="#1dc4c4"
              customSize="2xl:w-[1vw] 2xl:h-[1vw] w-4 h-4"
            />
          </div>
        </div>

        {/* Categories and Tags */}
        <p className="text-[1rem] 2xl:text-[1.2vw]">
          Category:{" "}
          <span className="text-priceColor text-[1rem] 2xl:text-[1.2vw]">
            {productData.categories.join(", ")}
          </span>
        </p>
        <p className="text-[1rem] 2xl:text-[1.2vw]">
          Tags:{" "}
          <span className="text-priceColor text-[1rem] 2xl:text-[1.2vw]">
            {productData.tags.join(", ")}
          </span>
        </p>
      </div>
    </div>
  );
}
