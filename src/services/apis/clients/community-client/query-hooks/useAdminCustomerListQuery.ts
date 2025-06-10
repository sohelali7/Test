import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of  category products from the backend.
 */
const ADMIN_CUSTOMER_LIST_QUERY_KEY = "admin-customer-list-query-key";

/**
 * This hook fetches a list of all the category products in the Asrae Marketplace.
 */
export const useAdminCustomerListQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [ADMIN_CUSTOMER_LIST_QUERY_KEY],
    queryFn: ()=>COMMUNITY_CLIENT.fetchAdminCustomerList(),
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    AdminCustomerListRefetch: refetch,
  };
};
