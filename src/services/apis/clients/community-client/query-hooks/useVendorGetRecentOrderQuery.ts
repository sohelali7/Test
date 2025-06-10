"use client";

import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const RECENT_ORDER_QUERY_KEY = "recent-order-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useVendorGetRecentOrderQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [RECENT_ORDER_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchRecentOrderList,
    networkMode: "always",
  });

  return {
    error,
    isError, 
    data,
    isLoading,
    isPending,
    RefetchRecentOrder: refetch,
  };
};
