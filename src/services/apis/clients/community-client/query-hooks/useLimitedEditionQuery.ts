import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const LIMITED_EDITION_QUERY_KEY = "limited_edition-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useLimitedEditionQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [LIMITED_EDITION_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchLimitedEditionList,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    limitedEditionRefetch: refetch,
  };
};
