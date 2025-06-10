"use client";
import { COMMUNITY_CLIENT } from "../communityClient";
import { useQueryWithUserId } from "@/services/react-query";

/**
 * This is to track the list of Sub Category from the backend.
 */
const SINGLE_SUB_CATEGORY_QUERY_KEY = "single-sub-category-query-key";

/**
 * This hook fetches a list of all the Single Sub Category in the Asrae Market place.
 */

export const useSingleSubCategoryQuery = (id: string) => {
  const { data, isError, error, isLoading, isPending, refetch } =
    useQueryWithUserId({
      queryKey: [SINGLE_SUB_CATEGORY_QUERY_KEY, id],
      queryFn: () => COMMUNITY_CLIENT.fetchSingleSubCategory(id), 
      networkMode: "always",
    });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    refetchSubCategory: refetch,
  };
};
