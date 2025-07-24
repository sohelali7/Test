import { TCreateProductResponseData, useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the Account Create mutation keys in react query cache.
 */
const MUT_PRODUCT_CREATE = "create-product-mutation-key";

interface ICreateProductOptions {
  onSuccessCallback: (data: TCreateProductResponseData) => void;
  onErrorCallback?: (err: IApiError) => void;
}

export const useVendorCreateProductMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: ICreateProductOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_PRODUCT_CREATE],
    networkMode: "always", // Even make calls when offline
    retry: false, // For login Request, do not retry failed requests.
    mutationFn: COMMUNITY_CLIENT.postCreateProduct,
    onSuccess: (response) => {
      console.log(response);
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useVendorCreateProductMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error,
    isPending,
    onCreateProduct: mutate,
  };
};
