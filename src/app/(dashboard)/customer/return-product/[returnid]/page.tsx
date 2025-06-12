"use client";



// import { ReturnProduct } from "@/features/return-product";
import { useCustomerRefundDetailsByIdQuery } from "@/services";
import { useParams } from "next/navigation";

/**
 * FormInventoryPage component for displaying and editing inventory details.
 *
 * @component
 * @returns {JSX.Element} The Inventorys component with fetched data.
 */
export default function ReturnProductPage() {
  const { id } = useParams();

  // Directly assign since it's already a string
  const refundId = id as string;

  // Fetch inventory details using the ID
  const { isError, isLoading, data } =
    useCustomerRefundDetailsByIdQuery(refundId);

  // Determine if fallback content should be rendered
  const hasNoData = !data;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  if (shouldRenderFallback) {
    return <div className="text-center py-4">Loading Product...</div>;
  }
  /**
   * Renders the Inventorys component with the fetched data.
   * If loading or error occurs, fallback rendering is handled by Inventorys.
   */
  // return <ReturnProduct editData={data} />;
}
