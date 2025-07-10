import { useQueryWithUserId } from "@/services";

import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the service requests history listing QUERY keys in react query cache.
 */
const USER_ALL_PRODUCT_SEARCH_LISTING_QUERY_KEY = "user-all-product-search-listing-query-key";

/**
 * This fetches the user's all product listing.
 */
export const useAllProductSearchListingQuery = (payload: string) => {
  const { data, isError, error, isLoading, isPending, refetch } =
    useQueryWithUserId({
      queryKey: [USER_ALL_PRODUCT_SEARCH_LISTING_QUERY_KEY],
      queryFn: () => COMMUNITY_CLIENT.getAllProductListingFilter(payload),
      networkMode: "always",
    });

  return {
    error,
    isError,
    isLoading,
    isPending,
    data,
    refetchAllProductListingFilter: refetch,
  };
};
