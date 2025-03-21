import { useQueryWithUserId } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const ORDER_DETAILS_LIST_QUERY_KEY = "order_details_list-query-key";

/**
 * This hook fetches a list of all the ORDER_DETAILS in the asare market place.
 */
export const useVendorOrderDetailsQuery = (id: string) => {
  console.log("API Response:");
  const { data, isError, error, isLoading, isPending, refetch } =
    useQueryWithUserId({
      queryKey: [ORDER_DETAILS_LIST_QUERY_KEY, id],
      queryFn: () => COMMUNITY_CLIENT.fetchVendorOrderDetailsbyId(id),
      networkMode: "always",
    });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    RefetchOrderDetails: refetch,
  };
};
