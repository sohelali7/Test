import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const ORDER_HISTORY_QUERY_KEY = "order_details-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useCustomerGetOrderHistoryQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [ORDER_HISTORY_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchCustomerGetOrderHistoryList,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    CustomerGetOrderHistoryListRefetch: refetch,
  };
};
