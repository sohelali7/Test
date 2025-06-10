import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of services from the backend.
 */
const SERVICES_LIST_QUERY_KEY = "services-list-query-key";

/**
 * This hook fetches a list of all the services in the Asrae Market place
 */
export const useAllServicesQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [SERVICES_LIST_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchAllServices,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    servicesRefetch: refetch,
  };
};
