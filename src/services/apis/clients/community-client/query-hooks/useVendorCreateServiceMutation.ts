import {  TCreateServiceResponseData, useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the Account Create mutation keys in react query cache.
 */
const MUT_SERVICE_CREATE = "create-service-mutation-key";

interface ICreateServiceOptions {
  onSuccessCallback: (data: TCreateServiceResponseData) => void;
  onErrorCallback?: (err: IApiError) => void;
}

export const useVendorCreateServiceMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: ICreateServiceOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_SERVICE_CREATE],
    networkMode: "always", // Even make calls when offline
    retry: false, // For login Request, do not retry failed requests.
    mutationFn: COMMUNITY_CLIENT.postCreateService,
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useVendorCreateServiceMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error,
    isPending,
    onCreateService: mutate,
  };
};
