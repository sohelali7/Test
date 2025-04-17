import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const FETCH_SERVICE_DETAILS_QUERY_KEY = "fetch-service-details-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useFetchServiceDetailsQuery = (id: string) => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [FETCH_SERVICE_DETAILS_QUERY_KEY],
    queryFn: () => COMMUNITY_CLIENT.fetchServiceDetails(id),
    networkMode: "always",
    enabled: !!id,
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    serviceDetailsRefetch: refetch,
  };
};
