import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const VENDOR_LIST_QUERY_KEY = "vendor_list-query-key";

/**
 * This hook fetches a list of all the vendor list in the bloom portal.
 */
export const useGetVendorListQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [VENDOR_LIST_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchVendorList,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    vendorListRefetch: refetch,
  };
};
