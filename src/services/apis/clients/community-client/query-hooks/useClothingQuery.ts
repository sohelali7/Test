"use client";

import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const CLOTHING_QUERY_KEY = "clothing-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useClothingQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [CLOTHING_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchClothingList,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    RefetchClothing: refetch,
  };
};
