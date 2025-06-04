"use client";

export const dynamic = 'force-dynamic';
import { Inventorys } from "@/features";
import { useVendorInventorydetailsbyIdQuery } from "@/services";
import { useParams } from "next/navigation";

/**
 * FormInventoryPage component for displaying and editing inventory details.
 *
 * @component
 * @returns {JSX.Element} The Inventorys component with fetched data.
 */
export default function FormInventoryPage() {
  const { id } = useParams();

  // Directly assign since it's already a string
  const inventoryId = id as string;

  // Fetch inventory details using the ID
  const { isError, isLoading, data } =
    useVendorInventorydetailsbyIdQuery(inventoryId);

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
  return <Inventorys editData={data} />;
}
