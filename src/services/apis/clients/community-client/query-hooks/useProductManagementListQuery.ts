import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const PRODUCT_MANAGEMENT_LIST_QUERY_KEY = "product_management_list-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useProductManagementListQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [PRODUCT_MANAGEMENT_LIST_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchProductManagementList,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    ProductManagementListRefetch: refetch,
  };
};
