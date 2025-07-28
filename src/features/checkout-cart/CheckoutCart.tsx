"use client";
import { HeadingTitle } from "@/components";
import { BillingInformation, OrderSummary, SavedAddress } from "./components";
// import {
//   IServiceItem,
//   useFetchServiceDetailsQuery,
//   useServiceStore,
// } from "@/services";
import { useState } from "react";
type BillingFormInputs = {
  firstName: string;
  lastName: string;
  companyName: string;
  streetAddress: string;
  zipCode: number;
  email: string;
  phoneNumber: number;
  shipToDifferentAddress: string;
  message: string;
  country: string;
  state: string;
  deliveryMethod: string;
  orderNote: string;
};
interface Address {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
}
export function CheckoutCart() {
  const [address, setAddress] = useState<Address | null>(null);
  const [info, setInfo] = useState<BillingFormInputs | null>(null);

  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      <div className="flex justify-center items-center w-full">
        <HeadingTitle title="Checkout -" subtitle="Checkout" products={false} />
      </div>

      <div className=" w-full">
        <div className="flex flex-col lg:flex-row gap-6 2xl:gap-[1.5rem]">
          {/* Left Section (Address & Billing) */}
          <div className="flex-1 space-y-6 2xl:space-y-[1.5vw]">
            <SavedAddress setAddress={setAddress} />

            <BillingInformation setInfo={setInfo} />
          </div>

          {/* Right Section (Order Summary) */}
          <div className="md:w-full lg:w-[35%] mb-3 2xl:mb-[0.75vw]">
            <OrderSummary info={info} address={address} />
          </div>
        </div>
      </div>
    </div>
  );
}
