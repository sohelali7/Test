import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const QUICK_LINK_QUERY_KEY = "quick_link-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useQuickLinkQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [QUICK_LINK_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchQuickLinkList,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    quickLinkRefetch: refetch,
  };
};
