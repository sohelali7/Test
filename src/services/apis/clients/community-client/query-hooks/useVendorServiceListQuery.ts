import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const VENDOR_SERVICE_LIST_QUERY_KEY = "vendor_service_list-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useVendorServiceListQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [VENDOR_SERVICE_LIST_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchVendorServiceList,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    VendorServiceListRefetch: refetch,
  };
};
