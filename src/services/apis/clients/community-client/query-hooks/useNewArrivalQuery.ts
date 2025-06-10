"use client";

import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const NEW_ARRIVAL_QUERY_KEY = "new_arrival-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useNewArrivalQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [NEW_ARRIVAL_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchNewArrivalList,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    newArrivalRefetch: refetch,
  };
};
