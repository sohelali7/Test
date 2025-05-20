import {  TAddVendorProductResponseData,  useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";


/**
 * This is to track the Account Create mutation keys in react query cache.
 */
const MUT_VENDOR_PRODUCTS_CREATE = "create-products-mutation-key";

interface IUpdateVendorProductsOptions {
  onSuccessCallback: (data: TAddVendorProductResponseData) => void;
  onErrorCallback?: (err: IApiError) => void;
}

export const useUpdateVendorProductsMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: IUpdateVendorProductsOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_VENDOR_PRODUCTS_CREATE],
    networkMode: "always", // Even make calls when offline
    retry: false, // For login Request, do not retry failed requests.
    mutationFn: COMMUNITY_CLIENT.updateProducts,
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useUpdateVendorProductsMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error,
    isPending,
    onUpdateProducts: mutate,
  };
};
