"use client";

import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const SUPPORT_QUERY_KEY = "support-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useVendorSupportQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [SUPPORT_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchSupportList,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    RefetchSupport: refetch,
  };
};
