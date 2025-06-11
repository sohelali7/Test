"use client";

import { useQueryWithUserId } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const REFUND_DETAILS_BY_ID_QUERY_KEY = "refund-details-by-id-query-key";
/**
 * This hook fetches a list of all the  in the bloom portal.
 */
export const useCustomerRefundDetailsByIdQuery = (id: string) => {
  const { data, isError, error, isLoading, isPending, refetch } =
    useQueryWithUserId({
      queryKey: [REFUND_DETAILS_BY_ID_QUERY_KEY],
      queryFn: () => COMMUNITY_CLIENT.fetchRefundDetailsByIdList(id),
      networkMode: "always",
    });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    CustomerMyRefundByIdRefetch: refetch,
  };
};
