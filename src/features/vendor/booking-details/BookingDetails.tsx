import React from "react";
import { CustomerDetails, PaymentDetails, ServiceDetails } from "./components";
import { TGetBookingByIdResponseData } from "@/services";

//interface for booking prop data
interface IBookingDetailsProps {
  data: TGetBookingByIdResponseData;
  VendorMyBookingByIdRefetch: () => void;
}

export function BookingDetails({
  data,
  VendorMyBookingByIdRefetch,
}: IBookingDetailsProps) {
  console.log(data, "datadata");
  return (
    <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw] ">
      <CustomerDetails
        data={data}
        VendorMyBookingByIdRefetch={VendorMyBookingByIdRefetch}
      />
      <ServiceDetails data={data} />
      <PaymentDetails data={data} />
    </div>
  );
}
