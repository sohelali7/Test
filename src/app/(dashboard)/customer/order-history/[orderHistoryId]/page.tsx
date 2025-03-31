"use client";

import { OrderHistoryDetails } from "@/features";
import { useVendorOrderHistoryDetailsQuery } from "@/services";
import { useParams } from "next/navigation";

/**
 * Page component for adding a new product.
 * This component renders the `Order Details` from vendor features.
 *
 * @
 * **/
export default function VendorUpdateOrderHistoryDetailsPage() {
  const { orderHistoryId } = useParams();
  // Directly assign since it's already a string
  const id = orderHistoryId as string;
  console.log("orderHistoryId id aa rhi hao",id)
  const { isError, isLoading, data } = useVendorOrderHistoryDetailsQuery(id);
  // Ensure data is always an array
  console.log("orderHistoryId>>>>>>>>>>",data)
  const hasNoData = data;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  if (!shouldRenderFallback) {
    return <p className="text-center py-10">Loading or no data available...</p>;
  }

  return <OrderHistoryDetails data={data} />;
}
