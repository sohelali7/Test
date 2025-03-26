import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const ORDER_dETAILS_QUERY_KEY = "order_details-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useCustomerGetAddressQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [ORDER_dETAILS_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchGetAddressList,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    GetAddressListRefetch: refetch,
  };
};
