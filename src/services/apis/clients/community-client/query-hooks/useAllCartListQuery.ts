import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of  category products from the backend.
 */
const CART_QUERY_KEY = "cart-query-key";

/**
 * This hook fetches a list of all the category products in the Asrae Marketplace.
 */
export const useAllCartListQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [CART_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchAllCart,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    cartRefetch: refetch,
  };
};
