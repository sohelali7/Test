import {  useQueryWithUserId } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const SUB_SERVICES_QUERY_KEY = "sub_services-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const useSubServicesQuery = (id:string) => {
  const { data, isError, error, isLoading, isPending, refetch } = useQueryWithUserId({
    queryKey: [SUB_SERVICES_QUERY_KEY,id],
    queryFn:()=> COMMUNITY_CLIENT.fetchSubServicesList(id),
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    SubServicesRefetch: refetch,
  };
};
