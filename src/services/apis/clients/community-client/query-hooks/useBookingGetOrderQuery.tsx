
"use client";

import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const GET_BOOKING_QUERY_KEY = "get-order-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useBookingGetOrderQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [GET_BOOKING_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchGetBookingList,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    RefetchGetBooking: refetch,
  };
};
