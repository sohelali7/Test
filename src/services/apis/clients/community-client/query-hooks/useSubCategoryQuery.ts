"use client";
import { COMMUNITY_CLIENT } from "../communityClient";
import { useQuery } from "@/services/react-query";

/**
 * This is to track the list of Sub Category from the backend.
 */

const SUB_CATEGORY_QUERY_KEY = "sub-category-query-key";

/**
 * This hook fetches a list of all the Sub Category in the Asrae Market place.
 */

export const useSubCategoryQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [SUB_CATEGORY_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchAllSubCategory,
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    singleSubCategoryRefetch: refetch,
  };
};
