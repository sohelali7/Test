"use client";


export const dynamic = 'force-dynamic';
import { AddProductForm } from "@/features";
import { useVendorProductdetailsbyIdQuery } from "@/services";
import { useParams } from "next/navigation";

/**
 * FormInventoryPage component for displaying and editing inventory details.
 *
 * @component
 */
export default function FormProductPage() {
  const { id } = useParams();

  // Directly assign since it's already a string
  const productId = id as string;

  // Fetch inventory details using the ID
  const { isError, isLoading, data } =
    useVendorProductdetailsbyIdQuery(productId);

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
  return <AddProductForm editData={data} id={productId} />;
}
