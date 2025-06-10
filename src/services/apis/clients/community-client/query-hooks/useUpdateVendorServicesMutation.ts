import {  TCreateVendorAccountResponseData, useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";


/**
 * This is to track the Account Create mutation keys in react query cache.
 */
const MUT_VENDOR_SERVICE_CREATE = "create-account-mutation-key";

interface IUpdateVendorServicesOptions {
  onSuccessCallback: (data: TCreateVendorAccountResponseData) => void;
  onErrorCallback?: (err: IApiError) => void;
}

export const useUpdateVendorServicesMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: IUpdateVendorServicesOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_VENDOR_SERVICE_CREATE],
    networkMode: "always", // Even make calls when offline
    retry: false, // For login Request, do not retry failed requests.
    mutationFn: COMMUNITY_CLIENT.updateServices,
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
    onUpdateServices: mutate,
  };
};
