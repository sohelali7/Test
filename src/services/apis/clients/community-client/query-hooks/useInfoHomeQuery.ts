import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const INFO_HOME_QUERY_KEY = "info_home-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useInfoHomeQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [INFO_HOME_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchInfoHomeList,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    infoHomeRefetch: refetch,
  };
};
