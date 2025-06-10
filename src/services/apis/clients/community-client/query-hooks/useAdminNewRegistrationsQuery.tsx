"use client";

import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const REGISTRATION_QUERY_KEY = "registrations-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useAdminNewRegistrationsQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [REGISTRATION_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchRegistrationsList,
    networkMode: "always",
  });

  return {
    error,
    isError, 
    data,
    isLoading,
    isPending,
    RefetchRecentOrder: refetch,
  };
};
