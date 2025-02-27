"use client"
import Image from "next/image";
import { HeadingTitle, Rating } from "@/components";
import { ClothingItems, SingleElectronic } from "@/constants";
import { useClothingQuery } from "@/services";

export function Clothing() {
  // Destructure properties from the highlighted product object
  const { name, season, discount, image } = SingleElectronic;

  const { isError, isLoading, data } = useClothingQuery();
  const hasNoData = !data || data.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  if (shouldRenderFallback) {
    return <div className="text-center py-4">Loading offers...</div>;
  }
console.log("first?????????",data)
  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      {/* Section heading with title and subtitle */}
      <HeadingTitle
        title="Glam Up -"
        subtitle="The Ultimate Fashion"
        products={true}
      />
      {/* Main content area */}
      <div className="mx-auto px-4 py-6">
        <div className="gap-6 flex lg:flex-row flex-col">
          {/* Highlighted product card */}
          <div className="bg-paleBlue  relative  border rounded-lg shadow-md text-center  ">
            <div className="flex flex-col items-center justify-start pt-2">
              <p className="font-light text-[1.2rem] 2xl:text-[1.4vw]">
                {season}
              </p>
              <h1 className="text-darkBlue font-bold	text-[1.7rem] 2xl:text-[2vw]">
                {name}
              </h1>
              <h1 className="text-darkBlue font-bold	text-[1.7rem] 2xl:text-[2vw]">
                {discount}
              </h1>
            </div>
            <div className="lg:w-[20rem] lg:h-[20rem] w-full 2xl:w-[20vw] 2xl:h-[20vw]">
              <Image
                src={image}
                alt="Summer Sale"
                className="w-full h-full rounded-lg object-cover"
              />
            </div>
          </div>
          {/* Clothing items list */}
          <div className="flex overflow-x-auto clothing-container gap-2">
            {data.map((product,index) => (
              <>
                <div
                  key={product.id}
                  className="border rounded-lg shadow-sm p-1 md:p-2 "
                >
                  <div className="w-[15rem] h-[20rem] 2xl:w-[15vw] 2xl:h-[20vw]">
                    {" "}
                    <Image
                      src={ClothingItems[index].image}
                      alt={product.name}
                      className="object-contain w-full h-full rounded-lg"
                    />
                  </div>
                  <div className="flex flex-col 2xl:gap-[0.8vw] 2xl:p-[0.5vw] ">
                    {" "}
                    <h3 className="font-bold mt-2 text-[1rem] 2xl:text-[1.4vw]">
                      {product.name}
                    </h3>
                    <Rating rating={Math.round(product.rating)} />
                    <div className="flex items-center gap-4 ">
                      <p className="font-semibold text-purple-600  text-[0.9rem] 2xl:text-[1.1vw]">
                        {product.price}
                      </p>
                      <p className="line-through text-gray-500 text-[0.9rem] 2xl:text-[1.1vw]">
                        {product.originalPrice}
                      </p>
                    </div>
                  </div>
                </div>
              </>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
