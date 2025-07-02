import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const REPORT_BOOKING_COUNT_QUERY_KEY = "admin-report-booking-query-key";

/**
 * This hook fetches a list of all the report booking in the Asrae market .
 */
export const useAdminReportBookingCountQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [REPORT_BOOKING_COUNT_QUERY_KEY],
    queryFn: () => COMMUNITY_CLIENT.adminReportBookingCount(),
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    revenueBookingCountRefetch: refetch,
  };
};
