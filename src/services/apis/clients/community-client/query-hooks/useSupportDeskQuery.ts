import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const SUPPORT_DESK_QUERY_KEY = "support_desk-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useSupportDeskQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [SUPPORT_DESK_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchSupportDeskList,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    supportDeskRefetch: refetch,
  };
};
