import React from "react";
import { CustomerDetails, PaymentDetails, ServiceDetails } from "./components";
import { TAdminGetBookingDetailsResponseData } from "@/services";

// Interface for the props expected by BookingDetails component
interface IBookingDetailsProps {
  data: TAdminGetBookingDetailsResponseData[]; // Booking details data
  VendorMyBookingByIdRefetch: () => void; // Refetch function to refresh data
}

// BookingDetails component displays customer, service, and payment info
export function BookingDetails({
  data,
  VendorMyBookingByIdRefetch,
}: IBookingDetailsProps) {
  return (
    <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw]">
      {/* Customer details section with refetch functionality */}
      <CustomerDetails
        data={data[0]}
        VendorMyBookingByIdRefetch={VendorMyBookingByIdRefetch}
      />

      {/* Service-related booking info */}
      <ServiceDetails data={data} />

      {/* Payment and billing details */}
      <PaymentDetails data={data[0]} />
    </div>
  );
}
