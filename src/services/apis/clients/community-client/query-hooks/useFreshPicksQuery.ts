import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const FRESH_PICKS_QUERY_KEY = "fresh_picks-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useFreshPicksQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [FRESH_PICKS_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchFreshPicksList,
    networkMode: "always",
  });
  return {
    error,
    isError,
    productData: data?.products,
    productSummary: data?.summary,
    isLoading,
    isPending,
    freshPicksRefetch: refetch,
  };
};
