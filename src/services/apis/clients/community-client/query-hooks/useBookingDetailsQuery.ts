"use client";

import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of Booking Details from the backend.
 */
const BOOKING_DETAILS_QUERY_KEY = "get-booking-details-query-key";

/**
 * This hook fetches a list of all the Booking Details in the Asrae market Place .
 */
export const useBookingDetailsQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [BOOKING_DETAILS_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetctBookingDetails,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    RefetchBookingDetails: refetch,
  };
};
