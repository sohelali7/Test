import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of  category products from the backend.
 */
const ADMIN_ORDER_REPORT_BOOKING_COUNT_QUERY_KEY = "admin-order-report-booking-count-query-key";

/**
 * This hook fetches a list of all the category products in the Asrae Marketplace.
 */
export const useAdminOrderReportBookingCountQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [ADMIN_ORDER_REPORT_BOOKING_COUNT_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchAdminOrderReportBookingCount,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    AdminOrderReportBookingCountRefetch: refetch,
  };
};
