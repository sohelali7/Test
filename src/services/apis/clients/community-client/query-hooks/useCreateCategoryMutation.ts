import { ICreateCategoryResponse, useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the create category mutation keys in react query cache.
 */
const CREATE_CATEGORY_MUTATION_KEY = "create-category-mutation-key";

interface ICreateCategoryOptions {
  onSuccessCallback: (data: ICreateCategoryResponse
    
  ) => void;
  onErrorCallback?: (err: IApiError) => void;
}

/**
 *
 * This for create category.
**/

export const useCreateCategoryMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: ICreateCategoryOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [CREATE_CATEGORY_MUTATION_KEY],
    networkMode: "always", // Even make calls when offline
    retry: false, // For create category Request, do not retry failed requests.
    mutationFn: COMMUNITY_CLIENT.postCreateCategory,
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useCreateCategoryMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error,
    isPending,
    onCreateCategory: mutate,
  };
};
