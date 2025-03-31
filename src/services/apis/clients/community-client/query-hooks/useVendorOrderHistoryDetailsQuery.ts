import { useQueryWithUserId } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const ORDER_HISTORY_DETAILS_LIST_QUERY_KEY = "order_history_details_list-query-key";

/**
 * This hook fetches a list of all the ORDER_DETAILS in the asare market place.
 */
export const useVendorOrderHistoryDetailsQuery = (id: string) => {
  console.log("''''''''''first''''''''''")
  const { data, isError, error, isLoading, isPending, refetch } =
    useQueryWithUserId({
      queryKey: [ORDER_HISTORY_DETAILS_LIST_QUERY_KEY, id],
      queryFn: () => COMMUNITY_CLIENT.fetchVendorOrderHistoryDetailsbyId(id),
      networkMode: "always",
    });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    RefetchOrderHistoryDetails: refetch,
  };
};
