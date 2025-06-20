"use client";

import { CustomerDetails, PaymentDetails, ProductDetails } from "./components";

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
  RefetchOrderDetails: () => void;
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
export function OrderDetails({ data, RefetchOrderDetails }: OrderDetailsProps) {
  return (
    <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw]">
      {/* Page heading with breadcrumbs */}

      <div className="bg-cardGray px-4 md:px-10 xl:px-[2vw] xl:py-[2vw] py-[4vw]">
        {/* Customer details section */}
        <CustomerDetails
          customerdata={data}
          RefetchOrderDetails={RefetchOrderDetails}
        />

        {/* Product details section */}
        <ProductDetails customerdata={data} />

        {/* Payment details section */}
        <PaymentDetails />
      </div>
    </div>
  );
}
