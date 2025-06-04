import { CustomerDetails, PaymentDetails, ServiceDetails } from "./components";
import { TAdminGetBookingDetailsResponseData } from "@/services";

// Props interface for BookingDetails
interface IBookingDetailsProps {
  data: TAdminGetBookingDetailsResponseData[]; // Booking details from API
  VendorMyBookingByIdRefetch: () => void;
}
// Main component
export function BookingDetails({ data }: IBookingDetailsProps) {
  console.log("BookingDetails", data);
  return (
    <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw]">
      {/* Customer information */}
      <CustomerDetails data={data[0]} />

      {/* Service-related booking info */}
      <ServiceDetails data={data} />

      {/* Payment and billing details */}
      <PaymentDetails data={data[0]} />
    </div>
  );
}
