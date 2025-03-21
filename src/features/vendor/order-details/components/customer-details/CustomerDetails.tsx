import { VendorHeadingTitle } from "@/components";
import { IconRegistry } from "@/constants";
import { WhiteSuccessIcon } from "@/features/icons";
import { BiChevronDown } from "react-icons/bi";
import { RxCross2 } from "react-icons/rx";

interface CustomerDetailsProps {
  data?: {
    customerName?: string;
    email?: string;
    phone?: string;
    address?: string;
    bookingDate?: string;
    amount?: string;
  };
}

// Customer details component
export const CustomerDetails = ({ data }: CustomerDetailsProps) => {
  if (!data) return <div>No customer details available</div>;

  return (
    <section>
      {/* Header buttons and heading title */}
      <div className="flex flex-col xl:flex-row justify-between mb-[0.6rem]">
        {/* Heading title */}
        <VendorHeadingTitle
          title="Order Id #45203"
          breadcrumbs={[
            { label: "Dashboard", href: "#" },
            { label: "Order Management", href: "#" },
            { label: "Order Details" }, // no href => not clickable
          ]}
        />
        <div className="flex flex-col sm:flex-row justify-end sm:items-center items-end gap-[1rem] sm:gap-[1rem] 2xl:gap-[1vw]">
          {/* Status Dropdown */}
          <div className="flex items-center bg-white px-4 py-2 2xl:px-[1vw] 2xl:py-[0.5vw] rounded-lg shadow-sm">
            <span className="xl:text-[1rem] text-[0.9rem] 2xl:text-[1vw] font-medium">Status:</span>
            <span className="text-lightOrange font-medium xl:text-[1rem] text-[0.9rem] 2xl:text-[1vw] mx-2">Pending</span>
            <BiChevronDown className="xl:text-[1.5rem] text-[1.3rem] 2xl:text-[1.3vw] text-gray-400" />
          </div>

          {/* Download Invoice Button */}
          <button className="flex items-center justify-center bg-white shadow-sm px-4 py-2 2xl:px-[1vw] 2xl:py-[0.5vw] rounded-lg">
            <IconRegistry.InvoiceIcon customSize="xl:w-[1.3rem] xl:h-[1.3rem] w-[1rem] h-[1rem] 2xl:w-[1vw] 2xl:h-[1vw]" />
            <span className="xl:text-[1rem] text-[0.9rem] 2xl:text-[1vw] font-medium">Download Invoice</span>
          </button>
        </div>
      </div>

      {/* Order details */}
      <div className="bg-white rounded-lg shadow-md p-5 2xl:p-[1.25vw] flex md:flex-row flex-col gap-[2rem] 2xl:gap-[2vw] items-baseline">
        {/* Customer info */}
        <div className="flex flex-col gap-[1rem] 2xl:gap-[1vw] pt-[1rem] 2xl:pt-[1vw]">
          <h2 className="font-light text-[1.1rem] 2xl:text-[1.3vw]">
            Customer Name: <span className="font-semibold">{data.customerName || 'N/A'}</span>
          </h2>
          <p className="flex gap-2 2xl:gap-[0.5vw] text-[1rem] 2xl:text-[1.2vw]">
            <IconRegistry.GmailIcon customSize="w-[1.4rem] 2xl:w-[1.7vw]" /> 
            {data.email || 'N/A'}
          </p>
          <p className="flex gap-2 2xl:gap-[0.5vw] text-[1rem] 2xl:text-[1.2vw]">
            <IconRegistry.DashboardCallIcon customSize="w-[1.4rem] 2xl:w-[1.7vw]" /> 
            {data.phone || 'N/A'}
          </p>
          <p className="flex gap-2 2xl:gap-[0.5vw] text-[1rem] 2xl:text-[1.2vw] w-full md:w-[80%]">
            <IconRegistry.DashboardLocationIcon customSize="w-[1.8rem] 2xl:w-[2.1vw]" /> 
            {data.address || 'N/A'}
          </p>
        </div>

        {/* Order details */}
        <div className="flex flex-col gap-[0.5rem] 2xl:gap-[0.5vw] items-center md:items-start">
          <h2 className="text-center font-light text-[1rem] 2xl:text-[1.1vw]">
            Order Date: <span className="font-semibold">Placed on: {data.bookingDate || 'N/A'}</span>
          </h2>
          <p className="text-[1.1rem] 2xl:text-[1.3vw] text-purple-600 font-semibold">
            {data.amount || 'N/A'}
          </p>
          <p className="font-light text-[1rem] 2xl:text-[1.1vw]">Total Amount</p>

          {/* Action Buttons */}
          <div className="flex flex-col gap-2 mt-2 w-[14rem] 2xl:w-[15vw]">
            <button className="backdrop-blur-sm bg-limeGreen/20 text-white py-2 px-4 2xl:py-[0.7vw] 2xl:px-[1vw] rounded flex justify-center items-center gap-2 2xl:gap-[0.5vw]">
              <span className="bg-limeGreen p-[0.3rem] 2xl:p-[0.3vw] rounded-md">
                <WhiteSuccessIcon customSize="w-[0.8rem] 2xl:w-[1vw] 2xl:h-[1vw]" />
              </span>
              <span className="text-cardGreen font-semibold text-[1rem] 2xl:text-[1.2vw]">Mark as Processed</span>
            </button>
            <button className="backdrop-blur-sm bg-lightRed/20 text-white py-2 px-4 2xl:py-[0.5vw] 2xl:px-[1vw] rounded flex justify-center items-center gap-2">
              <span className="p-[0.3rem] 2xl:p-[0.3vw] rounded-md">
                <RxCross2 className="text-lightRed font-bold text-[1.3rem] 2xl:text-[1.5vw]" />
              </span>
              <span className="text-lightRed font-semibold text-[1rem] 2xl:text-[1.2vw]">Cancel Order</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
