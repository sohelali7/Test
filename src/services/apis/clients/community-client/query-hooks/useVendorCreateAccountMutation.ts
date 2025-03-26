import {  TCustomerCreateAccountResponseData, useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";


/**
 * This is to track the Account Create mutation keys in react query cache.
 */
const MUT_ACCOUNT_CREATE = "create-account-mutation-key";

interface ICreateAccountOptions {
  onSuccessCallback: (data: TCustomerCreateAccountResponseData) => void;
  onErrorCallback?: (err: IApiError) => void;
}


export const useVendorCreateAccountMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: ICreateAccountOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_ACCOUNT_CREATE],
    networkMode: "always", // Even make calls when offline
    retry: false, // For login Request, do not retry failed requests.
    mutationFn: COMMUNITY_CLIENT.postVendorCreateAccount,
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useVendorCreateAccountMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error,
    isPending,
    onVendorCreateAccount: mutate,
  };
};
