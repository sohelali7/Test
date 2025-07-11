import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const TOTAL_REVENUE_COUNT_QUERY_KEY = "admin-total-revenue-query-key";

/**
 * This hook fetches a list of all the revenue count in the Asrae market .
 */
export const useAdminTotalRevenueCountQuery = (months:string) => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [TOTAL_REVENUE_COUNT_QUERY_KEY],
    queryFn: () => COMMUNITY_CLIENT.adminTotalRevenueCount(months),
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    totalRevenueCountRefetch: refetch,
  };
};
