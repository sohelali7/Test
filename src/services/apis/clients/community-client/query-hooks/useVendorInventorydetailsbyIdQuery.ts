"use client";

import { useQueryWithUserId } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const VENDOR_INVENTORY_DETAILS_BY_ID_QUERY_KEY = "vendor_inventory-details-by-id-query-key";
/**
 * This hook fetches a list of all the  in the bloom portal.
 */
export const useVendorInventorydetailsbyIdQuery = (id:string) => {
  const { data, isError, error, isLoading, isPending, refetch } = useQueryWithUserId({
    queryKey: [ VENDOR_INVENTORY_DETAILS_BY_ID_QUERY_KEY],
    queryFn: ()=> COMMUNITY_CLIENT.fetchVendorInventoryDetailsbyIdList(id),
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
