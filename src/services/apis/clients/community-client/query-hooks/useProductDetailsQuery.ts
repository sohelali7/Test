import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const PRODUCT_DETAILS_QUERY_KEY = "product_listing-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useProductDetailsQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [PRODUCT_DETAILS_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchProductDetails,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    ProductDetailsRefetch: refetch,
  };
};
