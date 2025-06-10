import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of services from the backend.
 */
const SUPPORT_MESSAGE_QUERY_KEY = "support-message-query-key";

/**
 * This hook fetches a list of all the services in the Asrae Market place
 */
export const useGetAllSupportMessageQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [SUPPORT_MESSAGE_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchAllSupportMessage,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    supportRefetch: refetch,
  };
};
