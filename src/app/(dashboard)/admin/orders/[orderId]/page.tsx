"use client";

import { AdminOrderDetails } from "@/features/admin";
import {
  TVendorgetOrderHistroyDetailResponseData,
  useVendorOrderDetailsQuery,
} from "@/services";
import { useParams } from "next/navigation";

/**
 * Page component for adding a new product.
 * This component renders the `Order Details` from vendor features.
 *
 * @
 * **/
export default function VendorOrderDetailsPage() {
  const { orderId } = useParams();

  // Directly assign since it's already a string
  const id = orderId as string;
  const { isError, isLoading, data, RefetchOrderDetails } =
    useVendorOrderDetailsQuery(id);

  // Ensure data is always an array
  const hasNoData = !data;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  if (shouldRenderFallback) {
    return <p className="text-center py-10">Loading or no data available...</p>;
  }

  return (
    <AdminOrderDetails
      data={data as TVendorgetOrderHistroyDetailResponseData}
      RefetchOrderDetails={RefetchOrderDetails}
    />
  );
}
