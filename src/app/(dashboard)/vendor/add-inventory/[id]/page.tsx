"use client";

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
  // Get the inventoryId from URL params
  const { inventoryId } = useParams();

  // Directly assign since it's already a string
  const id = inventoryId as string;

  // Fetch inventory details using the ID
  const { isError, isLoading, data } = useVendorInventorydetailsbyIdQuery(id);

  // Determine if fallback content should be rendered
  const hasNoData = !data;
  const shouldRenderFallback = isLoading || isError || hasNoData;

  console.log("->>>>>>>>>>>>>>>>", shouldRenderFallback);

  /**
   * Renders the Inventorys component with the fetched data.
   * If loading or error occurs, fallback rendering is handled by Inventorys.
   */
  return <Inventorys editData={data} />;
}
