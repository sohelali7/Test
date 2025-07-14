import { useQuery } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list  from the backend.
 */
const NEW_REGISTRATION_COUNT_QUERY_KEY = "admin-new-registration-query-key";

/**
 * This hook fetches a list of all the new new registration in the asrae market 
 */
export const useAdminNewRegistrationCountQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [NEW_REGISTRATION_COUNT_QUERY_KEY],
    queryFn: () => COMMUNITY_CLIENT.adminNewRegistrationCount(),
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    registrationCountRefetch: refetch,
  };
};
