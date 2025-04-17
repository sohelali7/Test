"use client";

import { useQueryWithUserId } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const BOOKING_DETAILS_BY_ID_QUERY_KEY = "booking-details-by-id-query-key";
/**
 * This hook fetches a list of all the  in the bloom portal.
 */
export const useVendorMyBookingByIdQuery = (id:string) => {
  const { data, isError, error, isLoading, isPending, refetch } = useQueryWithUserId({
    queryKey: [ BOOKING_DETAILS_BY_ID_QUERY_KEY],
    queryFn: ()=> COMMUNITY_CLIENT.fetchBookingDetailsByIdList(id),
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    VendorMyBookingByIdRefetch: refetch,
  };
};
