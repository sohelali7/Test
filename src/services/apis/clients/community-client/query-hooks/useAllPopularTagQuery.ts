import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of services from the backend.
 */
const POPULAR_LIST_QUERY_KEY = "popular-list-query-key";

/**
 * This hook fetches a list of all the services in the Asrae Market place
 */
export const useAllPopularTagQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [POPULAR_LIST_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchAllPopularTag,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    popularRefetch: refetch,
  };
};
