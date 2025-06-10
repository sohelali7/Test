"use client";

import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * Query key for caching and tracking the vendor account query.
 * This helps React Query differentiate and manage this specific query.
 */
const GET_VENDOR_ACCOUNT_QUERY_KEY = "get-vendor-account-query-key";

/**
 * Custom hook to fetch a list of vendor accounts from the backend.
 * Uses React Query's `useQuery` to fetch and manage API data efficiently.
 */
export const useVendorGetAccountQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [GET_VENDOR_ACCOUNT_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchGetAccountList,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    RefetchGetAccount: refetch,
  };
};
