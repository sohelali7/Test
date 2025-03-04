"use client";

import Image from "next/image";
import { useAllOfferQuery } from "@/services/apis/clients/community-client/query-hooks/useAllOfferQuery";
import { OfferCategoriesData } from "@/constants";

export function OfferCategories() {
  const { isError, isLoading, data } = useAllOfferQuery();
  const hasNoData = !Array.isArray(data) || data.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  console.log(shouldRenderFallback);
  console.log(data);

  if (shouldRenderFallback) {
    return <div className="text-center py-4">Loading offers...</div>;
  }

  return (
    <div className="overflow-x-auto offer-category-container">
      <div className="flex justify-around items-center gap-6 bg-background px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
        {data.map((category, index) => {
          const imageSrc =
            OfferCategoriesData[index]?.image?.src || "/fallback-image.png"; // Ensure fallback image
          return (
            <div
              className="flex gap-2 2xl:gap-[0.5vw] flex-col items-center min-w-[100px]"
              key={category.id}
            >
              <div className="w-[4rem] h-[4rem] 2xl:w-[5vw] 2xl:h-[5vw] rounded-full overflow-hidden border-0 border-gray-300 flex items-center justify-center">
                <Image
                  width={300}
                  height={200}
                  className="w-full h-full object-contain"
                  src={imageSrc}
                  alt="Offer category"
                />
              </div>

              <h3 className="mt-2 text-black font-inter font-normal text-center 2xl:text-[1.2vw] lg:text-[1.2rem] text-[0.9rem]">
                {category.name}
              </h3>
            </div>
          );
        })}
      </div>
    </div>
  );
}
