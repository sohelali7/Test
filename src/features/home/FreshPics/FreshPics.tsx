import { HeadingTitle } from "@/components/HeadingTitle/HeadingTitle";
import React from "react";
import Image from "next/image";
import { ImageRegistry } from "@/constants";
import { FreshPicsData } from "@/constants/fresh-pics-data";
import { Rating } from "@/components/Rating/Rating";
import { ShopingIcon } from "@/features/icons/ShopingIcon";
export function FreshPics() {
  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      <HeadingTitle
        title="Fresh Picks -"
        subtitle="Freshness Delivered Daily!"
        products={true}
      />
      <div className="max-w-7xl mx-auto px-4 py-6">
     
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
      
          <div className="bg-purple-50 border rounded-lg shadow-md text-center flex flex-col items-center w-[280px] h-[390px] ">
            <Image
              src={ImageRegistry.VegetableBanner}
              alt="Summer Sale"
              className="w-full h-full mt-4 rounded-lg object-cover"
            />
          </div>
        
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {FreshPicsData.map((product) => (
              <>
                <div className="border rounded-lg shadow-sm p-4 w-[300px] h-[120px] flex justify-between items-center	">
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
                    <h3 className="text-lg font-bold mt-2 text-[16px]">{product.name}</h3>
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
