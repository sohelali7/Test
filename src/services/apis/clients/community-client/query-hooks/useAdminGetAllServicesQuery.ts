import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of  category products from the backend.
 */
const ADMIN_ALL_SERVICES_QUERY_KEY = "admin-all-services-query-key";

/**
 * This hook fetches a list of all the category products in the Asrae Marketplace.
 */
export const useAdminGetAllServicesQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [ADMIN_ALL_SERVICES_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchAllServiceList,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    serviceRefetch: refetch,
  };
};
