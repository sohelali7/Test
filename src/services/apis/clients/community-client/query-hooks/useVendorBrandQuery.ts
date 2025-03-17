"use client";

import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const BRAND_QUERY_KEY = "brand-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useVendorBrandQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [BRAND_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchBrandList,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    RefetchBrand: refetch,
  };
};
