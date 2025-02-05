import React from "react";
import Image from "next/image";
import { FreshPicsData, SingleFreshPics } from "@/constants/fresh-pics-data";
import { ShopingIcon } from "@/features/icons/ShoppingIcon";
import { Button, HeadingTitle, Rating } from "@/components";
import { ArrowRightIcon } from "@/features/icons";


export function FreshPicks() {
  // Destructure properties from the highlighted SingleFreshPics
  const { sale, discount, image } = SingleFreshPics;
  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      {/* Section Heading */}
      <HeadingTitle
        title="Fresh Picks -"
        subtitle="Freshness Delivered Daily!"
        products={true}
      />
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Grid for Featured and Additional Products */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-6">
          {/* Featured Product */}
          <div className="bg-purple-50 relative  border rounded-lg shadow-md text-center  flex flex-col items-center w-full  xl:w-[280px] xl:h-[390px] md:h-[300px] sm:h-[300px] h-[400px] mx-auto  ">
            <div className="absolute top-2 inset-0 flex flex-col items-center justify-start">
              <p className="font-semibold">{sale}</p>
              <h1 className="text-teal-500 font-bold	my-2 text-[32px]">
                {discount}
              </h1>
              <Button
                variant="teal"
                title="Shop Now"
                rightIcon={
                  <ArrowRightIcon
                    customMargin={2}
                    width={18}
                    height={18}
                    fill="#ffff"
                  />
                }
                widthClass="w-40"
                heightClass="h-12"
              />
            </div>

            <Image
              src={image}
              alt="Summer Sale"
              className="w-full h-full rounded-lg object-cover"
            />
          </div>
          {/* Additional Products */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 md:grid-cols-2  gap-6 ">
            {FreshPicsData.map((product) => (
              <>
                <div
                  key={product.id}
                  className="border rounded-lg shadow-sm p-4 md:w-full  lg:w-[290px] h-[120px]  flex justify-between items-center	"
                >
                  <div>
                    {" "}
                    <Image
                      src={product.image}
                      alt={product.name}
                      className="w-20 h-15 object-cover rounded-lg"
                    />
                  </div>
                  <div>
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

                  <div className="rounded-full bg-lightGray p-2">
                    <ShopingIcon />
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
