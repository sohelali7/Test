"use client";

import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const MY_BOOKING_QUERY_KEY = "get-booking-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useVendorMyBookingQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [MY_BOOKING_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchMyBookingList,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    RefetchMyBooking: refetch,
  };
};
