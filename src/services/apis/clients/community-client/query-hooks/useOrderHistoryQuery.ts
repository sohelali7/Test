import { useQueryWithUserId } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const ORDER_HISTORY_QUERY_KEY = "order_history-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useOrderHistoryQuery = (id:string) => {
  const { data, isError, error, isLoading, isPending, refetch } = useQueryWithUserId({
    queryKey: [ORDER_HISTORY_QUERY_KEY,id],
    queryFn: () => COMMUNITY_CLIENT.fetchOrderHistoryList(id),
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    orderHistoryRefetch: refetch,
  };
};
