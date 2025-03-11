import { ICreateVendorServicesResponse, useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";


/**
 * This is to track the login mutation keys in react query cache.
 */
const MUT_CREATE_SERVICES = "create-services-mutation-key";

interface ICreateServicesOptions {
  onSuccessCallback: (data: ICreateVendorServicesResponse) => void;
  onErrorCallback?: (err: IApiError) => void;
}

/**
 * This register the user or vender to carpet market.
 */
export const useCreateVendorServicesMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: ICreateServicesOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_CREATE_SERVICES],
    networkMode: "always", // Even make calls when offline
    retry: false, // For login Request, do not retry failed requests.
    mutationFn: COMMUNITY_CLIENT.postCreateVendorServices,
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useCreateVendorServicesMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error,
    isPending,
    onCreateVendorServices: mutate,
  };
};
