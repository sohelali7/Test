import {  useQueryWithUserId } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const PRODUCT_FILTER_QUERY_KEY = "product_filter-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useProductFilterQuery = (id: string) => {
  const { data, isError, error, isLoading, isPending, refetch } =
    useQueryWithUserId({
      queryKey: [PRODUCT_FILTER_QUERY_KEY, id],
      queryFn: () => COMMUNITY_CLIENT.fetchProductFilter(id),
      networkMode: "always",
    });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    ProductFilterRefetch: refetch,
  };
};
