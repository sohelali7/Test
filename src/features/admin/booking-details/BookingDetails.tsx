import React from "react";
import { CustomerDetails, PaymentDetails, ServiceDetails } from "./components";
import { TGetBookingByIdResponseData } from "@/services";

// Props interface for BookingDetails
interface IBookingDetailsProps {
  data: TGetBookingByIdResponseData; // Booking details from API
  VendorMyBookingByIdRefetch: () => void; // Function to refetch booking
}

// Main component
export function BookingDetails({
  data,
  VendorMyBookingByIdRefetch,
}: IBookingDetailsProps) {
  return (
    <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw]">
      {/* Customer information */}
      <CustomerDetails
        data={data}
        VendorMyBookingByIdRefetch={VendorMyBookingByIdRefetch}
      />

      {/* Service-related booking info */}
      <ServiceDetails data={data} />

      {/* Payment and billing details */}
      <PaymentDetails data={data} />
    </div>
  );
}
