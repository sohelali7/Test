"use client";

import { OrderDetails } from "@/features";
import { useVendorOrderDetailsQuery } from "@/services";
import { useParams } from "next/navigation";

/**
 * Page component for adding a new product.
 * This component renders the `Order Details` from vendor features.
 *
 * @
 * **/
export default function VendorRefundDetailsPage() {
  const { id } = useParams();

  // Directly assign since it's already a string
  const RefundId = id as string;
  const { isError, isLoading, data, RefetchOrderDetails } =
    useVendorOrderDetailsQuery(RefundId);

  // Ensure data is always an array
  const shouldRenderFallback = isLoading || isError || !data;

  if (shouldRenderFallback) {
    return <p className="text-center py-10">Loading or no data available...</p>;
  }

  return <OrderDetails data={data} RefetchOrderDetails={RefetchOrderDetails} />;
}
