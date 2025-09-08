import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const ADDRESS_LIST_QUERY_KEY = "address_list-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useCustomerAddressListQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [ADDRESS_LIST_QUERY_KEY],
    queryFn:() => COMMUNITY_CLIENT.fetchAddressList(),
    networkMode: "always",
  });
console.log("object",data)
  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    addressListRefetch: refetch,
  };
};
