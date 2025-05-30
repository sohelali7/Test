import { useQueryWithUserId } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const PRODUCT_DETAILS_QUERY_KEY = "products_details-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useProductDetailsQuery = (id: string) => {
  const { data, isError, error, isLoading, isPending, refetch } =
    useQueryWithUserId({
      queryKey: [PRODUCT_DETAILS_QUERY_KEY, id],
      queryFn: () => COMMUNITY_CLIENT.fetchProductDetails(id),
      networkMode: "always",
    });
  console.log("data0", data);
  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    ProductDetailsRefetch: refetch,
  };
};
