"use client";

import { useState } from "react";
// import { products } from "@/constants/related-product";
import Image from "next/image";
import { Button, HeadingTitle, Rating } from "@/components";
import { useProductFilterListingQuery } from "@/services";
import { useSearchParams } from "next/navigation";
// import { ArrowRightIcon } from "@/features/icons";

// Component to display related products
export function RelatedProduct() {
  const id = useSearchParams().get("category");
  // State to toggle visibility of additional products
  const [showMore, setShowMore] = useState(false);
  const toggleShowMore = () => setShowMore((prev) => !prev);

  const { isError, isLoading, data } = useProductFilterListingQuery(
    id as string
  );

  const hasNoData = !data || data.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;
  console.log(shouldRenderFallback);
  // console.log("shouldRenderFallback", data);

  // Always show the first 4 products
  const initialProducts = data?.slice(0, 4);
  console.log("shouldRenderFallback", initialProducts);
  // Additional products that appear when 'More Products' is clicked
  const additionalProducts = data?.slice(4);
  return (
    <div className="py-5 2xl:py-[1.25vw]">
      {/* Section Heading */}
      <div className="flex flex-col md:flex-row justify-between items-center ">
        <div className="flex items-start w-full">
          <HeadingTitle
            title="Product"
            subtitle="Related Product"
            products={true}
          />
        </div>
        {/* Button to toggle additional products */}
        <div>
          <Button
            customeclass=""
            onClick={toggleShowMore}
            className="text-sm 2xl:text-[1.3vw] font-bold hover:underline focus:outline-none"
          />
        </div>
      </div>

      {/* Grid displaying the first four products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 2xl:grid-cols-4 gap-6">
        {(initialProducts ?? []).map((products) => (
          <div
            key={products.id}
            className="bg-white rounded-lg overflow-hidden"
          >
            <div className="border-2  border-[0.5] border-lightGray rounded-md">
              <div className="relative w-full h-60 2xl:h-[37rem] ">
                <Image
                  src={products.gallery[0]}
                  alt={products.name}
                  layout="fill"
                  objectFit="contain"
                />
              </div>
              <div className="p-4">
                <h2 className="text-[1.2rem] 2xl:text-[1.5vw]  font-semibold">
                  {products.name}
                </h2>
                <span>
                  <Rating rating={Math.round(products.rating)} />
                </span>

                <span className="text-purple-500 text-[1.2rem] 2xl:text-[1.5vw]">
                  AED {(products?.total ?? 0).toFixed(2)}
                  <span className="text-priceColor line-through text-[1.2rem] 2xl:text-[1.5vw] ">
                    AED {(products?.price ?? 0).toFixed(2)}
                  </span>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Conditionally render additional products when 'More Products' is clicked */}
      {showMore && (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 2xl:grid-cols-4 gap-6">
          {(additionalProducts ?? []).map((product) => (
            <div
              key={product.id}
              className="bg-white shadow-md rounded-lg overflow-hidden"
            >
              <div className="relative w-full h-48">
                <Image
                  src={product.gallery[0]}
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
