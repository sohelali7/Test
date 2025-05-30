import { ICreateSubCategoryResponse, useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the create sub category mutation keys in react query cache.
 */
const CREATE_SUB_CATEGORY_MUTATION_KEY = "create-sub-category-mutation-key";

interface ICreateSubCategoryOptions {
  onSuccessCallback: (data: ICreateSubCategoryResponse
    
  ) => void;
  onErrorCallback?: (err: IApiError) => void;
}

/**
 *
 * This for create category.
**/

export const useCreateSubCategoryMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: ICreateSubCategoryOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [CREATE_SUB_CATEGORY_MUTATION_KEY],
    networkMode: "always", // Even make calls when offline
    retry: false, // For create category Request, do not retry failed requests.
    mutationFn: COMMUNITY_CLIENT.createSubCategory,
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useSubcategoryMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error,
    isPending,
    onCreateSubCategory: mutate,
  };
};
