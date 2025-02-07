"use client";
import { useState } from "react";
import { FaFacebook, FaPinterest, FaTwitter } from "react-icons/fa";
import Image from "next/image";
import { product } from "@/constants/product-details-hero";
import { Button } from "@/components";
import { RiShoppingBag3Fill } from "react-icons/ri";

/**
 * ProductDetailsHero Component
 *
 * This component displays the details of a product, including images, pricing, brand,
 * stock status, description, and social sharing options.
 *
 * Features:
 * - Displays a large image of the product with selectable thumbnails.
 * - Shows product information such as name, price, discount, SKU, and brand.
 * - Provides a "Check Out" button for purchasing the item.
 * - Includes social media share buttons (Facebook, Twitter, Pinterest).
 */
export function ProductDetailsHero() {
  

  const [selectedImage, setSelectedImage] = useState(product.images[0]);

  return (
    <div className="container mx-auto p-4 flex flex-col lg:flex-row gap-8">
      {/* Images Section */}
      <div className="flex flex-row-reverse justify-around items-center lg:w-1/2">
        <Image
          src={selectedImage}
          alt={product.name}
          width={500}
          height={400}
          className="w-full max-w-md object-contain h-[70vh]"
        />
        <div className="flex flex-col gap-2 mt-4">
          {product.images.map((img, index) => (
            <Image
              key={index}
              src={img}
              alt="Thumbnail"
              width={300}
              height={200}
              className={`w-16 h-16 border object-contain ${
                selectedImage === img ? "border-green-500" : "border-gray-300"
              } cursor-pointer`}
              onClick={() => setSelectedImage(img)}
            />
          ))}
        </div>
      </div>

      {/* Product Info Section */}
      <div className="lg:w-1/2 space-y-4">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold ">{product.name}</h1>
          <p className="text-green-600 bg-green-100 round-md">
            {product.stockStatus}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="line-through text-gray-100">
            ${product.oldPrice.toFixed(2)}
          </span>
          <span className="text-xl font-semibold text-purple-500">
            ${product.price.toFixed(2)}
          </span>
          <span className="text-sm text-red-500 bg-red-50 px-2 py-1 rounded-xl">
            {product.discount}% OFF
          </span>
        </div>
        <p className="text-gray-300">SKU: {product.sku}</p>
        <div className="flex justify-between">
          <div className="flex items-center gap-2">
            <span className="text-gray-700">Brand: {product.brand.name}</span>
            <div>
              <Image
                src={product.brand.logo}
                alt={product.brand.name}
                width={100}
                height={100}
                className="w-10 h-8"
              />
            </div>
          </div>
          {/* Share Icons */}
          <div className="flex items-center gap-4 ">
            <span className="text-gray-700">Share item:</span>
            <FaFacebook className="text-blue-600 cursor-pointer" size={20} />
            <FaTwitter className="text-blue-400 cursor-pointer" size={20} />
            <FaPinterest className="text-red-500 cursor-pointer" size={20} />
          </div>
        </div>
        <p className="text-gray-600">{product.description}</p>

        <Button
          variant="teal"
          title="Check Out"
          widthClass="w-[40%] "
          leftIcon={
            <RiShoppingBag3Fill
              size={20}
              fill="#ffff"
              className="2xl:w-10 2xl:h-10 2xl:mb-16 2xl:relative 2xl:bottom-3 2xl:z-10 2xl:right-6"
            />
          }
        />

        {/* Categories and Tags */}
        <p className="text-gray-700">
          Category: {product.categories.join(", ")}
        </p>
        <p className="text-gray-700">Tags: {product.tags.join(", ")}</p>
      </div>
    </div>
  );
}
