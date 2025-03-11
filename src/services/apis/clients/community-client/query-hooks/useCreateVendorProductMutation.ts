import {  ICreateVendorProductResponse, useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the login mutation keys in react query cache.
 */
const MUT_CREATE_PRODUCT = "create-product-mutation-key";

interface ICreateProductOptions {
  onSuccessCallback: (data: ICreateVendorProductResponse) => void;
  onErrorCallback?: (err: IApiError) => void;
}

/**
 * This register the user or vender to carpet market.
 */
export const useCreateVendorProductMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: ICreateProductOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_CREATE_PRODUCT],
    networkMode: "always", // Even make calls when offline
    retry: false, // For login Request, do not retry failed requests.
    mutationFn: COMMUNITY_CLIENT.postCreateVendorProduct,
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useCreateVendorProductMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error,
    isPending,
    onCreateVendorProduct: mutate,
  };
};
