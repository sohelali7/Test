import { useQueryWithUserId } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";


/**
 * This is to track the category detail QUERY keys in react query cache.
 */
const CATEGORY_DETAIL_QUERY_KEY = "category-detail-query-key";

/**
 * This for get category by id
 */
export const useCategoryDetailQuery = (id: string) => {
  const { data, isError, error, isLoading, isPending, refetch } =
    useQueryWithUserId({
      queryKey: [CATEGORY_DETAIL_QUERY_KEY],
      queryFn: () => COMMUNITY_CLIENT.getCategoryDetailById(id),
      networkMode: "always",
    });

  return {
    error,
    isError,
    isLoading,
    isPending,
    data,
    onCategoryDetail: refetch,
  };
};