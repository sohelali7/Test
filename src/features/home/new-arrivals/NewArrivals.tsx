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
      <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-4 ">
        {NewArrivalsData.map((product) => (
          <div
            key={product.id}
            className="p-2 md:w-[230px] h-[400px] xl:[30rem] w-[300px] flex flex-col 2xl:w-[18vw] 2xl:h-[22vw] "
          >
            <div className="pb-[1.5rem] absolute">
              <h5 className="text-[1rem] 2xl:text-[1.1vw] space-y-2 pb-4 2xl:pb-4">
                New
              </h5>
              <span className="bg-green-600 text-white p-[0.7rem] 2xl:p-[0.5vw]  text-[1rem] 2xl:text-[1.1vw] rounded-xl">
                {product.discount}
              </span>
            </div>
            <div className=" flex justify-center items-center 2xl:py-[1.5vw]">
              <Image
                src={product.image}
                alt={product.name}
                height={100}
                width={200}
                className="w-[250px] h-[300px] xl:h-[18rem] 2xl:w-[15vw] 2xl:h-[11vw] object-cover"
              />
            </div>
            <div className=" flex flex-col justify-start items-start">
              {" "}
              <h3 className="text-[1rem] 2xl:text-[1.2vw] font-bold mt-2 text-start ">
                {product.name}
              </h3>
              <Rating rating={Math.round(product.rating)} />
              <div className="flex items-center gap-4">
                <p className="text-[1rem] 2xl:text-[1.2vw] font-semibold text-purple-600 text-start">
                  {product.price}
                </p>
                <p className="text-[1rem] 2xl:text-[1.2vw] line-through text-gray-500 text-start">
                  {product.originalPrice}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
