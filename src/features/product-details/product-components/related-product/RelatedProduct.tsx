"use client";

import { useState } from "react";
import { products } from "@/constants/related-product";
import Image from "next/image";

// Component to display related products
export function RelatedProduct() {
  // State to toggle visibility of additional products
  const [showMore, setShowMore] = useState(false);
  const toggleShowMore = () => setShowMore((prev) => !prev);

  // Always show the first 4 products
  const initialProducts = products.slice(0, 4);
  // Additional products that appear when 'More Products' is clicked
  const additionalProducts = products.slice(4);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Section Heading */}
      <div>
        <h1 className="text-xl font-bold mb-6">Related Product</h1>
      </div>

      {/* Button to toggle additional products */}
      <div className="mt-8">
        <button
          onClick={toggleShowMore}
          className="text-sm font-bold hover:underline focus:outline-none"
        >
          More Products
        </button>
      </div>

      {/* Grid displaying the first four products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 2xl:grid-cols-4 gap-6">
        {initialProducts.map((products) => (
          <div
            key={products.id}
            className="bg-white rounded-lg overflow-hidden"
          >
            <div className="relative w-full h-60">
              <Image
                src={products.image}
                alt={products.name}
                layout="fill"
                objectFit="cover"
              />
            </div>
            <div className="p-4">
              <h2 className="text-xl font-semibold">{products.name}</h2>
            </div>
          </div>
        ))}
      </div>

      {/* Conditionally render additional products when 'More Products' is clicked */}
      {showMore && (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 2xl:grid-cols-4 gap-6">
          {additionalProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white shadow-md rounded-lg overflow-hidden"
            >
              <div className="relative w-full h-48">
                <Image
                  src={product.image}
                  alt={product.name}
                  layout="fill"
                  objectFit="cover"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
