import { VendorHeadingTitle } from "@/components";
import { IconRegistry, recentBooking } from "@/constants";
import { WhiteCrossIcon, WhiteSuccessIcon } from "@/features/icons";
import { BiChevronDown } from "react-icons/bi";

/*
 * this component use to customer details component
 */
export const AdminCustomerDetails = () => {
  return (
    <section>
      {/* header buttons and heading title */}
      <div className="flex flex-col md:flex-row justify-between mb-[0.6rem]">
        {/* heading title */}
        <VendorHeadingTitle
          title="Request ID  : #R12345"
          breadcrumbs={[
            { label: "Dashboard", href: "#" },
            { label: "Request ID", href: "#" },
            { label: "#R12345" },
          ]}
        />
        <div className="flex flex-col sm:flex-row sm:items-center items-end gap-[1rem] sm:gap-[1rem] 2xl:gap-[1vw]">
          {/* Status Dropdown */}
          <div className="flex items-center bg-white  px-4 py-2 2xl:px-[1vw] 2xl:py-[0.5vw] rounded-lg shadow-sm">
            <span className="xl:text-[1rem] text-[0.9rem] 2xl:text-[1vw]  font-medium">
              Status :
            </span>
            <span className="text-lightOrange font-medium xl:text-[1rem] text-[0.9rem] 2xl:text-[1vw] mx-2">
              Pending
            </span>
            <BiChevronDown className="xl:text-[1.5rem] text-[1.3rem] 2xl:text-[1.3vw] text-gray-400" />
          </div>

          {/* Download Invoice Button */}
          <button className="flex items-center justify-center bg-white shadow-sm px-4 py-2 2xl:px-[1vw] 2xl:py-[0.5vw]  rounded-lg ">
            <IconRegistry.InvoiceIcon customSize="xl:w-[1.3rem] xl:h-[1.3rem] w-[1rem] h-[1rem] 2xl:w-[1vw] 2xl:h-[1vw]" />
            <span className="xl:text-[1rem] text-[0.9rem] 2xl:text-[1vw] font-medium">
              Download Invoice
            </span>
          </button>
        </div>
      </div>
      {/* order details */}
      <div className="bg-white rounded-lg shadow-md p-5 2xl:p-[1.25vw] flex md:flex-row flex-col gap-[2rem] 2xl:gap-[2vw] items-baseline">
        {/* customer info */}
        <div className="flex flex-col gap-[1rem] 2xl:gap-[1vw] pt-[1rem] 2xl:pt-[1vw] justify-center md:justify-start">
          <h2 className="font-light text-[1.1rem] 2xl:text-[1.3vw]">
            Customer Name:{" "}
            <span className="font-semibold ">{recentBooking.customerName}</span>
          </h2>

          <p className="flex gap-2 2xl:gap-[0.5vw] text-[1rem] 2xl:text-[1.2vw]">
            <IconRegistry.GmailIcon customSize="w-[1.4rem] 2xl:w-[1.7vw]" />{" "}
            johndoe@gmail.com
          </p>
          <p className="flex gap-2 2xl:gap-[0.5vw] text-[1rem] 2xl:text-[1.2vw]">
            <IconRegistry.DashboardCallIcon customSize="w-[1.4rem] 2xl:w-[1.7vw]" />{" "}
            {recentBooking.phone}
          </p>
          <p className="flex gap-2 2xl:gap-[0.5vw] text-[1rem] 2xl:text-[1.2vw] w-full md:w-[80%]">
            <IconRegistry.DashboardLocationIcon customSize="w-[1.8rem] 2xl:w-[2.1vw]" />{" "}
            {recentBooking.address}
          </p>
        </div>
        {/* order details Details */}
        <div className="flex flex-col gap-[0.5rem] 2xl:gap-[0.5vw] items-center md:items-start w-full md:w-max">
          <h2 className="flex md:flex-row flex-col items-center font-light text-[1rem] 2xl:text-[1.1vw]">
            Booking Date:{" "}
            <span className="font-semibold ">{recentBooking.bookingDate}</span>
          </h2>
          <p className="text-[1.1rem] 2xl:text-[1.3vw] text-purple-600 font-semibold">
            {recentBooking.amount}
          </p>
          <p className="font-light text-[1rem] 2xl:text-[1.1vw]">
            Total Amount
          </p>

          {/* Action Buttons */}
          <div className="flex md:justify-start justify-center gap-2 mt-2 md:w-[20rem] 2xl:w-[20vw]">
            <button className="bg-lightRed text-white py-2 px-6 2xl:py-[0.5vw] 2xl:px-[1.5vw] rounded flex justify-center items-center gap-2">
              <span className="backdrop-blur-sm bg-white/20 p-[0.3rem] 2xl:p-[0.4vw] rounded-md">
                <WhiteCrossIcon customSize="w-[0.8rem] 2xl:w-[1vw]" />{" "}
              </span>
              <span className="text-[0.9rem] 2xl:text-[1.1vw]">Reject</span>
            </button>
            <button className="bg-limeGreen text-white py-2  px-6 2xl:py-[0.5vw] 2xl:px-[1.5vw] rounded flex justify-center items-center gap-2">
              <span className="backdrop-blur-sm bg-white/20 p-[0.3rem] 2xl:p-[0.4vw] rounded-md">
                <WhiteSuccessIcon customSize="w-[0.8rem] 2xl:w-[1vw]" />
              </span>
              <span className="text-[0.9rem] 2xl:text-[1.1vw]">Accept</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
