"use client";

import Image from "next/image";
import { useState } from "react";

import { useSearchParams } from "next/navigation";
import { useFetchServiceDetailsQuery, useServiceStore } from "@/services";
import { HeadingTitle, ModalOverlay } from "@/components";
import { CleanServiceModel } from "../cleaning-services-model";

export function PropertyMaintenance() {
  const { addItem } = useServiceStore();
  // const route = useRouter();
  const [selected, setSelected] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const paramId = useSearchParams().get("id") as string;
  const { data, isLoading, isError } = useFetchServiceDetailsQuery(paramId);
  const hasNoData = !data;
  const shouldRenderFallback = isLoading || isError || hasNoData;
  console.log("useFetchServiceDetailsQuery", data?.subservices[0]?.packages[0]);

  const handleCleanService = (id: string) => {
    const body = [];
    body.push(id);
    addItem({ subservices: body });
    setIsModalOpen(true);
  };

  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      <HeadingTitle
        title="Services -"
        subtitle=" Property Maintenance"
        products={false}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {shouldRenderFallback ? (
          <p className="text-gray-500 text-center">No services available</p>
        ) : (
          // Array.isArray(data) &&
          data?.subservices?.map((service) => {
            return (
              <div
                key={service.id}
                className={`relative cursor-pointer rounded-lg border-2 p-8 transition-all
          bg-[#fbfbfb] flex justify-center items-center flex-col ${
            selected === service?.name
              ? "border-purple-500 shadow-lg"
              : "border-gray-200"
          }`}
                onClick={() => {
                  setSelected(service?.name);
                  handleCleanService(service?.id);
                }}
              >
                <Image
                  src={service?.image}
                  alt={service.name}
                  width={300}
                  height={150}
                  className="w-[9rem] h-[9rem] lg:w-[17rem] lg:h-[13rem] 2xl:w-[17vw] 2xl:h-[15vw] 2xl:m-[0.5vw] m-0 object-cover rounded-lg bg-slate-600"
                />
                <p className="text-center text-[1rem] 2xl:text-[1vw] mt-2 font-medium">
                  {service?.name}
                </p>
              </div>
            );
          })
        )}
      </div>

      {/* 👇 Modal appears when isModalOpen is true */}
      <ModalOverlay
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        width="w-full max-w-[60rem] "
        height="h-[32rem] 2xl:h-[30vw]"
      >
        <CleanServiceModel data={data?.subservices[0]?.packages || []} />
      </ModalOverlay>
    </div>
  );
}
