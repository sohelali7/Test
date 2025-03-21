"use client";

import { HeadingTitle } from "@/components/heading-title/HeadingTitle";
// import { services } from "@/constants";
import { useAllServicesQuery } from "@/services";

import Image from "next/image";
import { useRouter } from "next/navigation";

export function Services() {
  const route = useRouter();
  const { isError, isLoading, data } = useAllServicesQuery();

  const hasNoData = !data || data.length <= 0;
  const shouldRenderFallback = isLoading || isError || hasNoData;
  console.log(shouldRenderFallback);

 

  const handleServices = () => {
    // route.push(`/cleaning-service?id=${id}`);
    route.push(`/commercial-service`);
    // route.push(`/commercial-service?id=${id}`);
    
    
  };

  return (
    <div className="bg-gray-100  px-4 sm:px-6 md:px-10 lg:px-12 xl:px-[6vw] py-4 lg:py-[2vw]">
      <div className="">
        <HeadingTitle
          title="Services -"
          subtitle="What Service You Want Book"
          products={false}
        />

        {/* {shouldRenderFallback ? null : ( */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
          {data?.map((service) => (
            <div
              key={service.id}
              // onClick={() => handleServices(service.id)}
              onClick={() => handleServices()}
              className="bg-white relative cursor-pointer rounded-lg shadow-md overflow-hidden w-full h-[21rem] 2xl:h-[21vw]"
            >
              {/* {service?.gallery?.length > 0 ? ( */}
              <Image
                src={service?.image}
                // src={services[index].image}
                alt={service.name}
                width={400}
                height={200}
                className="w-full h-full object-cover"
              />
              {/* ) : null} */}
              <div className="w-full h-[50px] 2xl:h-[2.3vw] absolute bottom-0 flex items-end justify-center bg-black bg-opacity-50 p-2">
                <h2 className="text-[1rem] 2xl:text-[1.2vw] font-semibold text-white">
                  {service.name}
                </h2>
              </div>
            </div>
          ))}
        </div>
        {/* )} */}
      </div>
    </div>
  );
}
