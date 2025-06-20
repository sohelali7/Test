import { ICancelOrderResponse, useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the login mutation keys in react query cache.
 */
const MUT_CANCEL_ORDER_BY_VENDOR = "vendor-cancel-order-mutation-key";

interface IDeleteProductOptions {
  onSuccessCallback: (data: ICancelOrderResponse) => void;
  onErrorCallback?: (error: IApiError) => void;
}

export const useUpdateOrderCancelMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: IDeleteProductOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_CANCEL_ORDER_BY_VENDOR],
    networkMode: "always",
    retry: false,
    mutationFn: COMMUNITY_CLIENT.CancelOrderById,
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useUpdateOrderCancelMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error,
    isPending,
    onCancelOrderByVendor: mutate,
  };
};
