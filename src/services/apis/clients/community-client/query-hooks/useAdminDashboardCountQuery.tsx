import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const DASHBOARD_COUNT_QUERY_KEY = "admin-dashboard-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useAdminDashboardCountQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [DASHBOARD_COUNT_QUERY_KEY],
    queryFn: () => COMMUNITY_CLIENT.adminDashboardCount(),
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    dashboardCountRefetch: refetch,
  };
};
