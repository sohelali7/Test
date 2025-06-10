import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const SAVED_CARD_QUERY_KEY = "saved_card-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useCustomerGetSavedCardQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [SAVED_CARD_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchSavedCardList,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    SavedCardListRefetch: refetch,
  };
};
