import { useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";
import {ICreateProductCategoryResponseData} from "../types";

/**
 * This is to track the login mutation keys in react query cache.
 */
const MUT_ADMIN_CREATE_CATEGORY = "admin-create-category-mutation-key";

interface ICreateCategoryOptions {
  onSuccessCallback: (data: ICreateProductCategoryResponseData) => void;
  onErrorCallback?: (err: IApiError) => void;
}

/**
 * This register the user or vender to carpet market.
 */
export const useCreateProductCategoryMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: ICreateCategoryOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_ADMIN_CREATE_CATEGORY],
    networkMode: "always", // Even make calls when offline
    retry: false, // For login Request, do not retry failed requests.
    mutationFn: COMMUNITY_CLIENT.postAdminProductCategory,
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useCreateProductCategoryMutation",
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
