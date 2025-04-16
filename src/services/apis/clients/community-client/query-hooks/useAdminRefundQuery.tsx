"use client";

import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const GET_REFUND_QUERY_KEY = "get-refund-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useAdminRefundQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [GET_REFUND_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchGetRefundList,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    RefetchRefund: refetch,
  };
};
