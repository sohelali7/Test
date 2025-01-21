import { HeadingTitle } from "@/components";
import { ElectronicProducts } from "@/constants";
import Image from "next/image";
import React from "react";

export function Electronics() {
  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      {/* Section Heading */}
      <HeadingTitle
        title="Gadget Haven -"
        subtitle="Explore Our Electronics Range"
        products={false}
      />
      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Highlighted Product */}
        <div className="">
          <div className="border rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300">
            <div className="md:w-[500px] w-full h-full md:h-[500px] mx-auto">
              <Image
                src={ElectronicProducts[0].image}
                alt={ElectronicProducts[0].name}
                className="object-fit bg-center	"
                width={500}
                height={500}
              />
            </div>
            <div className="p-4">
              <h2 className="text-lg font-bold">
                {ElectronicProducts[0].name}
              </h2>
              <a
                href={`/${ElectronicProducts[0].category.toLowerCase()}`}
                className="text-customLightPurple hover:underline underline underline-offset-4"
              >
                {ElectronicProducts[0].category} →
              </a>
            </div>
          </div>
        </div>
        {/* Additional Products Grid */}
        <div className="grid grid-rows-2 gap-8">
          {ElectronicProducts.slice(1).map((product) => (
            <div
              key={product.id}
              className="border rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300 flex flex-row-reverse items-end justify-between"
            >
              <div className="w-[354px] h-[250px] ">
                <Image
                  src={product.image}
                  alt={product.name}
                  className="object-fit bg-center	w-[300px] h-[250px] "
                  width={354}
                  height={319}
                />
              </div>
              <div className="p-4">
                <h2 className="text-lg font-bold text-[22px]">
                  {product.name}
                </h2>
                <a
                  href={`/${product.category.toLowerCase()}`}
                  className="text-customLightPurple hover:underline underline underline-offset-4"
                >
                  {product.category} →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
