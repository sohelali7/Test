'use client'

import { Button, HeadingTitle, Rating } from "@/components";
import Image from "next/image";
import { RiShoppingBag3Fill } from "react-icons/ri";

import { usePackagesQuery } from "@/services";
import { useSearchParams } from "next/navigation";
import { service } from "@/constants";

// import { useState } from "react";

/**
 * CommercialCleaningService Component
 * Fetches and displays commercial cleaning service packages dynamically.
 */
export function CommercialCleaningService() {
  // const [selectedService, setSelectedService] = useState<string | null>(null);
  const searchParams = useSearchParams();
  const id = searchParams.get("id") as string;

  // Fetch packages based on the ID
  const { isError, isLoading, data } = usePackagesQuery(id);
  const hasNoData = !data || data.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;
  console.log("object",shouldRenderFallback)

  // if (shouldRenderFallback) {
  //   return <p className="text-center py-10">Loading or no data available...</p>;
  // }

  return (
    <div className="bg-gray-100 px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      {/* Heading Section */}
      <div className="flex justify-center items-center">
        <HeadingTitle
          title="Packages-"
          subtitle="Commercial Cleaning Services"
          products={false}
        />
      </div>

      {/* Service Packages Grid */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {/* {data.map((service) => ( */}
        {service.map((items) => (
          <div
            key={items.id}
            className="bg-white flex flex-col justify-center items-center border border-gray overflow-hidden p-2 2xl:p-[0.5vw] "
          >
            <div className="w-[20rem] h-[12rem] md:w-[24rem] md:h-[14rem] lg:w-[28rem] lg:h-[16rem] xl:w-[32rem] xl:h-[15rem] 2xl:w-[36rem] 2xl:h-[20rem]">
              {/* Service Image */}
              <Image
                src={items.image}
                alt={items.title}
                height={200}
                width={300}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Service Details */}
            <div className="p-5">
              <h2 className="font-semibold text-[1rem] 2xl:text-[1.2vw] text-gray-800">
                {items.title}
              </h2>
              <p className="text-priceColor text-[1rem] 2xl:text-[0.9vw] text-wrap mt-2">
                {items.description}
              </p>

              {/* Price and Add to Cart Button */}
              <div className="flex flex-row justify-between items-start">
                <div className="flex flex-col lg:flex-row justify-between items-start">
                  <div>
                    <p className="mb-1 flex self-start">
                      <Rating rating={items.rating} />
                    </p>
                    <p className="text-purple-600 text-[1rem] 2xl:text-[0.9vw] mt-2">
                      {items.price} 
                      {/* <span>{items.price}</span> */}
                    </p>
                  </div>
                </div>
                <div className="py-[1rem]">
                  <Button
                  customeclass=""
                    title="Add to cart"
                    variant="teal"
                    leftIcon={<RiShoppingBag3Fill size={20} fill="#ffff" />}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
