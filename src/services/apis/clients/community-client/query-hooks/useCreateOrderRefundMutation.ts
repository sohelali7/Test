import { TCustomerRefundResponseData, useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";


/**
 * This is to track the login mutation keys in react query cache.
 */
const MUT_CUSTOMER_CREATE_REFUND = "customer-create-refund-mutation-key";

interface ICreateCustomerRefundOptions {
  onSuccessCallback: (data: TCustomerRefundResponseData) => void;
  onErrorCallback?: (err: IApiError) => void;
}

/**
 *
 * This register the user or vender to Asrae market.
**/

export const useCreateOrderRefundMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: ICreateCustomerRefundOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_CUSTOMER_CREATE_REFUND],
    networkMode: "always", // Even make calls when offline
    retry: false, // For login Request, do not retry failed requests.
    mutationFn: COMMUNITY_CLIENT.postCustomerRefund,
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useCreateOrderRefundMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error,
    isPending,
    onCreateRefund: mutate,
  };
};
