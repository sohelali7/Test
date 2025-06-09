import { BiChevronDown } from "react-icons/bi";
import { CustomerDetails, PaymentDetails, ServiceDetails } from "./components";
import { TAdminGetBookingDetailsResponseData } from "@/services";
import { IconRegistry } from "@/constants";
import { VendorHeadingTitle } from "@/components";

// Props interface for BookingDetails
interface IBookingDetailsProps {
  data: TAdminGetBookingDetailsResponseData;
  VendorMyBookingByIdRefetch: () => void;
}

// Main component
export function AdminBookingDetails({ data }: IBookingDetailsProps) {
  // Prevent rendering if data is not valid
  if (!data || typeof data !== "object") {
    return <div>No booking data found.</div>;
  }

  return (
    <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw]">
      <div className="flex flex-col xl:flex-row justify-between mb-[0.6rem]">
        <div>
          <VendorHeadingTitle
            title={`Booking Id - ${data?.orderId ?? "N/A"}`}
            breadcrumbs={[
              { label: "Dashboard", href: "#" },
              { label: "Booking", href: "/admin/orders" },
              { label: "Booking Details" },
            ]}
          />
        </div>

        {/* Header buttons and heading title */}
        <div className="flex flex-col sm:flex-row justify-end sm:items-center items-end gap-[1rem] sm:gap-[1rem] 2xl:gap-[1vw]">
          {/* Status Dropdown */}
          <div className="flex items-center bg-white px-4 py-2 2xl:px-[1vw] 2xl:py-[0.5vw] rounded-lg shadow-sm">
            <span className="xl:text-[1rem] text-[0.9rem] 2xl:text-[1vw] font-medium">
              Status:
            </span>
            <span className="text-lightOrange font-medium xl:text-[1rem] text-[0.9rem] 2xl:text-[1vw] mx-2">
              Pending
            </span>
            <BiChevronDown className="xl:text-[1.5rem] text-[1.3rem] 2xl:text-[1.3vw] text-gray-400" />
          </div>
          {/* Download Invoice Button */}
          <button className="flex items-center justify-center bg-white shadow-sm px-4 py-2 2xl:px-[1vw] 2xl:py-[0.5vw] rounded-lg">
            <IconRegistry.InvoiceIcon customSize="xl:w-[1.3rem] xl:h-[1.3rem] w-[1rem] h-[1rem] 2xl:w-[1vw] 2xl:h-[1vw]" />
            <span className="xl:text-[1rem] text-[0.9rem] 2xl:text-[1vw] font-medium">
              Download Invoice
            </span>
          </button>
        </div>
      </div>
      {/* Customer information */}
      <CustomerDetails data={data} />

      {/* Service-related booking info */}
      <ServiceDetails data={[data]} />

      {/* Payment and billing details */}
      <PaymentDetails data={data} />
    </div>
  );
}
