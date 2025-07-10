"use client";

import { CustomerDetails, PaymentDetails, ProductDetails } from "./components";
import { VendorHeadingTitle } from "@/components";
import { BiChevronDown } from "react-icons/bi";
import { IconRegistry } from "@/constants";
import { TVendorgetOrderHistroyDetailResponseData } from "@/services";

/**
 * Props type definition for OrderDetails component.
 */
interface OrderDetailsProps {
  /**
   * Order details data fetched from API.
   * This data includes customer, product, and payment details.
   */
  data: TVendorgetOrderHistroyDetailResponseData;
}

/**
 * OrderDetails Component
 *
 * This component renders detailed information about an order, including:
 * - Customer details
 * - Product details
 * - Payment details
 *
 * @param {OrderDetailsProps} props - The component props containing order details.
 * @returns {JSX.Element} - Rendered order details section.
 */
export function AdminOrderDetails({ data }: OrderDetailsProps) {
  return (
    <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw]">
      {/* Page heading with breadcrumbs */}
      <div className="flex flex-col xl:flex-row justify-between mb-[0.6rem]">
        <div>
          <VendorHeadingTitle
            title={`Order Id - ${data?.orderNumber ?? "N/A"}`}
            breadcrumbs={[
              { label: "Dashboard", href: "#" },
              { label: "Order Management", href: "#" },
              { label: "Order Details" }, // no href => not clickable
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
      <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw]">
        {/* Customer details section */}
        <CustomerDetails customerdata={data} />

        {/* Product details section */}
        <ProductDetails customerdata={data} />

        {/* Payment details section */}
          <PaymentDetails customerdata={data}/>
      </div>
    </div>
  );
}
