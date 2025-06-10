import { useQuery } from '@/services';
import { COMMUNITY_CLIENT } from '../communityClient';

/**
 * This is to track the list of  category products from the backend.
 */
const CATEGORY_QUERY_KEY = 'category-query-key';

/**
 * This hook fetches a list of all the category products in the Asrae Marketplace.
 */
export const useAllCategoryQuery = () => {
  const { data, isError, error, isLoading, isPending, refetch } = useQuery({
    queryKey: [CATEGORY_QUERY_KEY],
    queryFn: COMMUNITY_CLIENT.fetchAllCategory,
    networkMode: 'always',
  });

  return {
    error,
    isError,
    data,
    isLoading,
    isPending,
    categoryRefetch: refetch,
  };
};
