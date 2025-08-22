"use client";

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
  const productId = id as string;

  const { isError, isLoading, data } =
    useVendorProductdetailsbyIdQuery(productId);

  if (isLoading)
    return <div className="text-center py-4">Loading Product...</div>;
  if (isError)
    return (
      <div className="text-center py-4 text-red-500">Error loading product</div>
    );
  if (!data) return <div className="text-center py-4">No product found</div>;

  return <AddProductForm editData={data} id={productId} />;
}
