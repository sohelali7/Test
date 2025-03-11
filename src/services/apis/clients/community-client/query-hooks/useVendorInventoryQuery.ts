"use client";

import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const VENDOR_INVENTORY_QUERY_KEY = "vendor_inventory-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useVendorInventoryQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [ VENDOR_INVENTORY_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchVendorInventoryList,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    VendorInventoryRefetch: refetch,
  };
};
