"use client";

import Image from "next/image";
import { useState } from "react";
import { useSearchParams } from "next/navigation";

import { useFetchServiceDetailsQuery, useServiceStore } from "@/services";
import { HeadingTitle, ModalOverlay } from "@/components";
import { CleanServiceModel } from "@/features/cleaning-services-model";

export function PropertyMaintenance() {
  const { addItem } = useServiceStore();
  // const route = useRouter();
  const [selected, setSelected] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const paramId = useSearchParams().get("id") as string;
  const { data, isLoading, isError } = useFetchServiceDetailsQuery(paramId);
  const hasNoData = !data;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  const handleCleanService = (id: string) => {
    const body = [];
    body.push(id);
    addItem({ subservices: body });

    setIsModalOpen(true);
  };

  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw] 2xl:px-[1vw] 2xl:py-[0.5vw]">
      <HeadingTitle
        title="Services -"
        subtitle=" Property Maintenance"
        products={false}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 2xl:gap-[1.5vw]">
        {shouldRenderFallback ? (
          <p className="text-priceColor text-center">No services available</p>
        ) : (
          // Array.isArray(data) &&
          data?.subservices?.map((service) => {
            return (
              <div
                key={service.id}
                className={`relative cursor-pointer rounded-lg border-2 p-8 2xl:p-[2vw] 2xl:rounded-[0.5vw] transition-all
          bg-cardGray flex justify-center items-center flex-col ${
            selected === service?.name
              ? "border-cardViolet shadow-lg"
              : "border-cardGray"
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
                  className="w-[9rem] h-[9rem] lg:w-[17rem] lg:h-[13rem] 2xl:w-[17vw] 2xl:h-[15vw] object-cover rounded-lg bg-priceColor"
                />
                <p className="text-center text-[1rem] 2xl:text-[1.5vw] p-4 2xl:p-[1vw] font-medium">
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
        height="h-[32rem] 2xl:h-[31vw]"
      >
        <CleanServiceModel data={data?.subservices[0]?.packages || []} />
      </ModalOverlay>
    </div>
  );
}
