import { IUpdateCategoryResponse, useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the update category mutation keys in react query cache.
 */
const UPDATE_CATEGORY_MUTATION_KEY = "update-category-mutation-key";

interface IUpdateCategoryOptions {
  onSuccessCallback: (data: IUpdateCategoryResponse) => void;
  onErrorCallback?: (err: IApiError) => void;
}

/**
 * Update category .
 */
export const useUpdateCategoryMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: IUpdateCategoryOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [UPDATE_CATEGORY_MUTATION_KEY],
    networkMode: "always", // Even make calls when offline
    retry: false, // For login Request, do not retry failed requests.
    mutationFn: COMMUNITY_CLIENT.updateCategory,
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useUpdateCategoryMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error,
    isPending,
    onEditCategory: mutate,
  };
};






