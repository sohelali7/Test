"use client"; // 👈 Add this at the top

import { useQuery } from "@tanstack/react-query"; // Ensure you're using react-query
import { COMMUNITY_CLIENT } from "../communityClient";

const SUB_CATEGORY_QUERY_KEY = "sub-category-query-key";

export const useSubCategoryQuery = (id: string) => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [SUB_CATEGORY_QUERY_KEY, id],
    queryFn: () => COMMUNITY_CLIENT.fetchAllSubCategory(id),
    networkMode: "always",
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    subCategoryRefetch: refetch,
  };
};
