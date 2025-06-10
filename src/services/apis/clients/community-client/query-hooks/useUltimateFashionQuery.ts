import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const ULTIMATE_FASHION_QUERY_KEY = "ultimate_fashion-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useUltimateFashionQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [ULTIMATE_FASHION_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchUltimateFashionList,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    ultimateFashionRefetch: refetch,
  };
};
