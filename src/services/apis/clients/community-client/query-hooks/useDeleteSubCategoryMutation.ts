import {  IDeleteSubCategoryResponse, useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the delete sub category mutation keys in react query cache.
 */
const DELETE_SUB_CATEGORY_MUTATION_KEY = "delete-sub-category-mutation-key";

interface IDeleteSubCategoryOptions {
  onSuccessCallback: (data: IDeleteSubCategoryResponse) => void;
  onErrorCallback?: (error: IApiError) => void;
}
  
/**
 * This delete the sub category
 */
export const useDeleteSubCategoryMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: IDeleteSubCategoryOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [DELETE_SUB_CATEGORY_MUTATION_KEY],
    networkMode: "always", // Even make calls when offline
    retry: false, // For delete category Request, do not retry failed requests.
    mutationFn: COMMUNITY_CLIENT.deleteSubCategory,
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useDeleteSubCategoryMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error,
    isPending,
    onDeleteSubCategory: mutate,
  };
};