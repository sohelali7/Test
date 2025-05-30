import { IUpdateSubCategoryResponse, useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the update sub category mutation keys in react query cache.
 */
const UPDATE_SUB_CATEGORY_MUTATION_KEY = "update-sub-category-mutation-key";

interface IUpdateSubCategoryOptions {
  onSuccessCallback: (data: IUpdateSubCategoryResponse) => void;
  onErrorCallback?: (err: IApiError) => void;
}

/**
 * Update Sub category .
 */
export const useUpdateSubCategoryMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: IUpdateSubCategoryOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [UPDATE_SUB_CATEGORY_MUTATION_KEY],
    networkMode: "always", // Even make calls when offline
    retry: false, // For login Request, do not retry failed requests.
    mutationFn: COMMUNITY_CLIENT.updateSubCategory,
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useUpdateSubCategoryMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error,
    isPending,
    onEditSubCategory: mutate,
  };
};






