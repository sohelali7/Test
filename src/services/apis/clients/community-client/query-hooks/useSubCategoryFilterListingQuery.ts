import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const SubCategory_Filter_LISTING_QUERY_KEY =
  "SubCategory_filter_listing-query-key";

/**
 * This hook fetches a list of all the Subcategory Filter in the Market Place.
 */
export const useSubcategoryFilterListingQuery = (id: string) => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [SubCategory_Filter_LISTING_QUERY_KEY],
    queryFn: () => COMMUNITY_CLIENT.fetchSubcategoryFilterListing(id),
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    SubcategoryFilterRefetch: refetch,
  };
};
