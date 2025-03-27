"use client";

import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const CUSTOMER_SAVE_CARD_QUERY_KEY = "customer-save-card-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useCustomerSaveCardQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [CUSTOMER_SAVE_CARD_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchSaveCardList,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    refetchSaveCard: refetch,
  };
};
