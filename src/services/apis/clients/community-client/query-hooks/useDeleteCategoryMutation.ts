import {  IDeleteCategoryResponse, useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the delete category mutation keys in react query cache.
 */
const DELETE_CATEGORY_MUTATION_KEY = "delete-category-mutation-key";

interface IDeleteCategoryOptions {
  onSuccessCallback: (data: IDeleteCategoryResponse) => void;
  onErrorCallback?: (error: IApiError) => void;
}
  
/**
 * This delete the category
 */
export const useDeleteCategoryMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: IDeleteCategoryOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [DELETE_CATEGORY_MUTATION_KEY],
    networkMode: "always", // Even make calls when offline
    retry: false, // For delete category Request, do not retry failed requests.
    mutationFn: COMMUNITY_CLIENT.deleteCategory,
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useDeleteCategoryMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error,
    isPending,
    onDeleteCategory: mutate,
  };
};