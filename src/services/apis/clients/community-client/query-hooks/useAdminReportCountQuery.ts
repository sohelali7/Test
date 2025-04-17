import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of  category products from the backend.
 */
const ADMIN_REPORT_QUERY_KEY = "admin-report-query-key";

/**
 * This hook fetches a list of all the category products in the Asrae Marketplace.
 */
export const useAdminReportCountQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [ADMIN_REPORT_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchAdminReportCount,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    AdminReportCountRefetch: refetch,
  };
};
