import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const ELECTRONIC_RANGE_QUERY_KEY = "electronic_range-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useElectronicRangeQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [ELECTRONIC_RANGE_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchElectronicRangeList,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    electronicRangeRefetch: refetch,
  };
};
