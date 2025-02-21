
import { useQuery } from '@/services';
import { COMMUNITY_CLIENT } from '../communityClient';

/**
 * This is to track the list of products from the backend.
 */
const SUB_CATEGORY_QUERY_KEY = 'sub-category-query-key';

/**
 * This hook fetches a list of all the products in the bloom portal.
 */
export const useSubCategoryQuery = (id:string) => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [SUB_CATEGORY_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchAllSubCategory(id),
    networkMode: 'always',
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
