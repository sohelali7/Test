"use client";

import { InputField } from "@/components";
import { IServiceData, IServiceItem } from "@/services";
import { useEffect } from "react";

type BillingInformationProps = {
  data: IServiceItem;
  products?: IServiceData;
  setBilling: (billing: IServiceItem) => void;
};

export function BillingInformation({
  data,
  products,
  setBilling,
}: BillingInformationProps) {
  useEffect(() => {
    if (data) {
      setBilling(data);
    }
  }, [data, setBilling]);
  return (
    <div className="bg-white space-y-6">
      {/* Customize Your Requirements Information */}
      <div>
        <h2 className="text-[1.5rem] 2xl:text-[1.5vw] font-semibold mb-4 2xl:mb-[1vw]">
          Customize Your Requirements
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 2xl:gap-[1vw] ">
          <InputField
            name=""
            label="Number Of Bedrooms"
            placeholder="Number Of Bedrooms"
            value={String(data?.numberOfBedrooms ?? "")}
            disabled
          />
          <InputField
            name=""
            label="Number Of Bathrooms"
            placeholder="Number Of Bathrooms"
            value={String(data?.numberOfBathrooms ?? "")}
            disabled
          />
        </div>

        <div className="grid grid-cols-1 gap-4 mt-4 2xl:mt-[1vw]">
          <InputField
            name=""
            label="Service"
            placeholder="Service"
            value={products?.serviceName || ""}
            disabled
          />
        </div>
      </div>

      {/* Booking Date & Time */}
      <div>
        <h2 className="text-[1.5rem] 2xl:text-[1.5vw] font-semibold py-4 2xl:py-[1vw]">
          Booking Date & Time
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 2xl:gap-[1vw]">
          <InputField
            name=""
            label="Date"
            placeholder="Date"
            value={data?.orderDate || ""}
            disabled
          />
          <InputField
            name=""
            label="Timing"
            placeholder="Timing"
            value={data?.arrivalTime || ""}
            disabled
          />
        </div>
      </div>

      {/* Frequency Info */}
      <div>
        <h2 className="text-[1.5rem] 2xl:text-[1.5vw] font-semibold py-2 2xl:py-[0.5vw]">
          Select Frequency
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-1 gap-5 2xl:gap-[1.25vw]">
          <InputField
            name=""
            label="Recurring"
            placeholder="Recurring"
            value={data?.frequency || ""}
            disabled
          />
          <div>
            <label className="block text-[1rem] 2xl:text-[1.1vw] pb-2 2xl:pb-[0.5vw] font-normal">
              Note
            </label>
            <textarea
              placeholder="Notes about your order"
              value={data?.note || ""}
              disabled
              className="w-full px-4 py-2 2xl:px-[1vw] 2xl:py-[0.5vw] border 2xl:rounded-[0.375vw] 2xl:border rounded-md h-24 border-priceColor text-[1rem] 2xl:text-[1.1vw] bg-lightMistGray"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
