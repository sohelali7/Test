import { HeadingTitle, Rating } from "@/components";
import { NewArrivalsData } from "@/constants/new-arrivals-data";
import Image from "next/image";
import React from "react";

export function NewArrivals() {
  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      {/* Section Heading */}
      <HeadingTitle
        title="What's New -"
        subtitle="New Arrivals"
        products={true}
      />
      {/* Product List Container */}
      <div className="flex  gap-4 new-arrival-container overflow-x-auto">
        {NewArrivalsData.map((product) => (
          <>
            <div
              key={product.id}
              className="min-w-[230px] border rounded-lg shadow-sm p-2 md:w-[230px] h-[400px] w-[300px] flex flex-col items-center "
            >
              <div>
                {" "}
                <Image
                  src={product.image}
                  alt={product.name}
                  className="w-[250px] h-[300px] object-cover rounded-lg"
                />
              </div>
              <div className="">
                {" "}
                <h3 className="text-lg font-bold mt-2 text-[16px]">
                  {product.name}
                </h3>
                <Rating rating={Math.round(product.rating)} />
                <div className="flex items-center gap-4">
                  <p className="text-lg font-semibold text-purple-600  text-[14px]">
                    {product.price}
                  </p>
                  <p className="text-sm line-through text-gray-500 text-[14px]">
                    {product.originalPrice}
                  </p>
                </div>
              </div>
            </div>
          </>
        ))}
      </div>
    </div>
  );
}
