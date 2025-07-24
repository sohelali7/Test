import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const SUPPORT_QUERY_KEY = "admin-support-query-key";

/**
 * This hook fetches a list of all the report booking in the Asrae market .
 */
export const useAdminGetSupportListQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [SUPPORT_QUERY_KEY],
    queryFn: () => COMMUNITY_CLIENT.adminSupport(),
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
