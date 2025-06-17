"use client";

import { RefundDetails } from "@/features"
import { useCustomerRefundDetailsByIdQuery } from "@/services";
import { useParams } from "next/navigation";

export default function RefundDetailsPage() {
  const { id } = useParams();
  
    // Directly assign since it's already a string
    const refundId = id as string;
  
    // Fetch inventory details using the ID
    const { isError, isLoading, data } =
      useCustomerRefundDetailsByIdQuery(refundId);
  
    // Determine if fallback content should be rendered
    const hasNoData = !data;
    const shouldRenderFallback = isLoading || isError || hasNoData;
    console.log("ttppppppp--->>>", refundId);
    // console.log(shouldRenderFallback);
  
    if (shouldRenderFallback) {
      return <div className="text-center py-4">Loading Product...</div>;
    }
  
  return <RefundDetails data={data} />;
}
