import { useQueryWithUserId } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const WISH_LIST_QUERY_KEY = "wish_list-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useWishListQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQueryWithUserId({
    queryKey: [WISH_LIST_QUERY_KEY],
    queryFn:() => COMMUNITY_CLIENT.fetchWishList(),
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    wishListRefetch: refetch,
  };
};
