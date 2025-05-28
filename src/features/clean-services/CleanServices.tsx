"use client";

import { Button, HeadingTitle } from "@/components";
import { Suspense, useState } from "react";
import { useSubServicesQuery } from "@/services/apis/clients/community-client/query-hooks/useSubServicesQuery";
import { useRouter, useSearchParams } from "next/navigation";

/**
 * CleanServices Component
 *
 * This component fetches and displays a list of cleaning services based on an ID from the query parameters.
 * Users can select a service, and the component includes a heading and a "Next" button for navigation.
 */
export function CleanServices() {
  const route = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id") as string;

  // Fetch sub-services based on the ID
  const { isError, isLoading, data } = useSubServicesQuery(id);
  const hasNoData = !data || data.length === 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;
console.log("CleanServices",data)
  const handleCleanService = (id: string) => {
    route.push(`/clean-service-model?id=${id}`);
  };

  // State to track the selected service
  const [selectedService, setSelectedService] = useState<string | null>(null);

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <div className="flex flex-col items-center justify-center px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
        {/* Heading Section */}
        <div className="flex justify-center items-center">
          <HeadingTitle
            title="Legal -"
            subtitle="Cleaning Services"
            products={false}
          />
        </div>

        {/* Services List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-3xl 2xl:max-w-[50vw] 2xl:h-[30rem]">
          {shouldRenderFallback ? (
            <p className="text-gray-500 text-center">No services available</p>
          ) : (
            data?.map((service) => (
              <div
                key={service.id}
                onClick={() => handleCleanService(service.id)}
              >
                <div
                  onClick={() => setSelectedService(service.id)}
                  className={`w-full p-4 2xl:p-[1rem] border-2 border-lightGray rounded-lg text-center mb-4 2xl:mb-[1vw] text-[1.2rem] 2xl:text-[1.2vw] flex items-center justify-center
              ${
                selectedService === service.id
                  ? "border-purple-500 text-purple-500"
                  : "border-gray-400 text-gray-500"
              }`}
                >
                  {service.name}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Next Button */}
        <Button
          customeclass=""
          variant="teal"
          title="Next"
          widthClass="w-[8rem] md:w-[12rem] 2xl:w-[15vw]"
          heightClass="h-[3rem] 2xl:h-[3.5vw] md:h-[3.5rem]"
          disabled={!selectedService}
        />
      </div>
    </Suspense>
  );
}
