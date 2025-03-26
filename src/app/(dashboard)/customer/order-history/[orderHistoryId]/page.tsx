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
export default function VendorOrderHistoryDetailsPage() {
  const { orderHistoryId} = useParams();

  // Directly assign since it's already a string
  const id = orderHistoryId as string;
  const { isError, isLoading, data } = useVendorOrderHistoryDetailsQuery(id);

  console.log("VendorOrderHistoryDetailsPage",data);
  // Ensure data is always an array
  const hasNoData = data;
  const shouldRenderFallback = isLoading || isError || hasNoData;
  console.log(shouldRenderFallback);

//   if (shouldRenderFallback) {
//     return <p className="text-center py-10">Loading or no data available...</p>;
//   }

  return<OrderHistoryDetails data={data}/>
}
