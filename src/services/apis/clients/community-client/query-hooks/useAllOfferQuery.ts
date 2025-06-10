"use client";
import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of Offer from the backend.
 */
const OFFER_QUERY_KEY = "Offer-query-key";

/**
 * This hook fetches a list of all the Offer in the Asrae Market place.
 */
export const useAllOfferQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [OFFER_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchAllOffer,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    RefetchOffer: refetch,
  };
};
