import {  useQueryWithUserId } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const PACKAGES_QUERY_KEY = "packages-query-key";

/**
 * This hook fetches a list of all the new arrival in the bloom portal.
 */
export const usePackagesQuery = (id: string) => {
  const { data, isError, error, isLoading, isPending, refetch } =
    useQueryWithUserId({
      queryKey: [PACKAGES_QUERY_KEY, id],
      queryFn: () => COMMUNITY_CLIENT.fetchPackagesList(id),
      networkMode: "always",
    });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    refetchPackages: refetch,
  };
};
