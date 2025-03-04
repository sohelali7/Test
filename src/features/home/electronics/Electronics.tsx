"use client";
import { HeadingTitle } from "@/components";
import { ElectronicProducts } from "@/constants";
import { useElectronicRangeQuery } from "@/services";
import Image from "next/image";

/**
 * Electronics Component
 * 
 * This component fetches and displays a range of electronic products.
 * It includes a highlighted product and additional product listings in a grid layout.
 *
 * Features:
 * - Displays a featured electronic product with name and category.
 * - Lists additional electronic products in a structured grid.
 * - Uses `useElectronicRangeQuery` to fetch product data.
 * - Handles loading and error states gracefully.
 */
export function Electronics() {
  const { isError, isLoading, data } = useElectronicRangeQuery();
  const hasNoData = !data || data.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;
 
  if (shouldRenderFallback) {
    return <div className="text-center py-4">Loading Product...</div>;
  }
  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      {/* Section Heading */}
      <HeadingTitle
        title="Gadget Heaven -"
        subtitle="Explore Our Electronics Range"
        products={false}
      />
      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Highlighted Product */}
        <div className="">
          <div className="border rounded-lg bg-lightMistGray shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300">
            <div className="md:w-[500px] w-full h-full md:h-[500px] 2xl:w-[30vw] 2xl:h-[30vw]">
              <Image
                src={ElectronicProducts[0].image} // Add image in backend data base
                alt={ElectronicProducts[0].name}
                className="object-fit bg-center w-full h-full"
              />
            </div>
            <div className="p-4">
              <h2 className="text-[1rem] 2xl:text-[1.2vw] font-bold">
                {data[0].name}
              </h2>
              <a
                // href={`/${ElectronicProducts[0].category.toLowerCase()}`}
                className="text-customLightPurple hover:underline underline underline-offset-4 text-[1rem] 2xl:text-[1.2vw]"
              >
                {ElectronicProducts[0].category} →
              </a>
            </div>
          </div>
        </div>
        {/* Additional Products Grid */}

        <div className="grid grid-rows-2 gap-8">
          {data.slice(0,1).map((product,index) => (

            <div
              key={product.id}
              className="border bg-lightMistGray rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300 
      flex flex-col md:flex-row-reverse md:items-end md:justify-center gap-8 py-2 "
            >
              {/* Image (Centered on Mobile) */}
              <div className="w-[15rem] h-[10rem] lg:w-[20rem] lg:h-[15rem] 2xl:w-[20vw] 2xl:h-[15vw] my-4 mx-auto md:mx-0">
                <Image
                  src={ElectronicProducts[index+1].image}
                  alt={product.name}
                  className="object-contain bg-center w-full h-full"
                />
              </div>

              {/* Name & Category (Start from Left) */}
              <div className="p-4 text-start md:text-left">
                <h2 className="text-[1rem] 2xl:text-[1.2vw] font-bold">
                  {product.name}
                </h2>
                <a
                  // href={`/${product.category.toLowerCase()}`}
                  className="text-customLightPurple hover:underline underline underline-offset-4 text-[1rem] 2xl:text-[1.2vw]"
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
