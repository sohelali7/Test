"use client";

import { useQueryWithUserId } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the list of products from the backend.
 */
const   ADMIN_ADD_USER_BY_ID_QUERY_KEY = "admin_add-user-by-id-query-key";
/**
 * This hook fetches a list of all the  in the bloom portal.
 */
export const useAdminAddUserbyIdQuery = (id: string) => {
  const { data, isError, error, isLoading, isPending, refetch } =
    useQueryWithUserId({
      queryKey: [ADMIN_ADD_USER_BY_ID_QUERY_KEY + id],
      queryFn: () => COMMUNITY_CLIENT.fetchAdminAddUserbyIdList(id),
      networkMode: "always",
    });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    AdminAddUserRefetch: refetch,
  };
};
