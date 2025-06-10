"use client";

import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const USER_PROFILE_QUERY_KEY = "user-profile-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useUserProfileQuery = (token:string) => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [USER_PROFILE_QUERY_KEY],
    queryFn:()=> COMMUNITY_CLIENT.fetchUserProfileList(token),
    networkMode: "always",
    enabled:!!token,
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    RefetchUserProfile: refetch,
  };
};
