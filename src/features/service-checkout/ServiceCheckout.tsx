"use client";
import { HeadingTitle } from "@/components";
import { BillingInformation, OrderSummary, SavedAddress } from "./components";
import {
  IServiceItem,
  useFetchServiceDetailsQuery,
  useServiceStore,
} from "@/services";
import { useState } from "react";

interface Address {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
}
export function ServiceCheckout() {
  const [address, setAddress] = useState<Address | null>(null);
  const [billing, setBilling] = useState<IServiceItem>({});
  const { items: data } = useServiceStore();
  const serviceId = data?.addServiceId;

  // Call hook only if serviceId is available
  const {
    data: services,
    isLoading,
    isError,
  } = useFetchServiceDetailsQuery(serviceId ?? "");
  const hasNoData = !data;
  const shouldRenderFallback = isLoading || isError || hasNoData;
 
  if (shouldRenderFallback) {
    return <div className="animate-pulse bg-gray-200 h-4 w-full rounded" />;
  }

  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      <div className="flex justify-center items-center w-full">
        <HeadingTitle title="Checkout -" subtitle="Checkout" products={false} />
      </div>

      <div className=" w-full">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Section (Address & Billing) */}
          <div className="flex-1 space-y-6">
            <SavedAddress setAddress={setAddress} />

            <BillingInformation
              data={data}
              products={services}
              setBilling={setBilling}
            />
          </div>

          {/* Right Section (Order Summary) */}
          <div className="md:w-full lg:w-[35%] mb-3">
            <OrderSummary
              data={data}
              products={services}
              address={address}
              billing={billing}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
