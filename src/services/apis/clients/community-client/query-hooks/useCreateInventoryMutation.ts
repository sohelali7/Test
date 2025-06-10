import { useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";
import { TVendorInventoryResponseData } from "../types";

/**
 * This is to track the login mutation keys in react query cache.
 */
const MUT_VENDOR_CREATE_INVENTORY = "vendor-create-inventory-mutation-key";

interface ICreateVendorInventoryOptions {
  onSuccessCallback: (data: TVendorInventoryResponseData) => void;
  onErrorCallback?: (err: IApiError) => void;
}

/**
 *
 * This register the user or vender to Asrae market.
**/

export const useCreateInventoryMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: ICreateVendorInventoryOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_VENDOR_CREATE_INVENTORY],
    networkMode: "always", // Even make calls when offline
    retry: false, // For login Request, do not retry failed requests.
    mutationFn: COMMUNITY_CLIENT.postVendorInventory,
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useCreateInventoryMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error,
    isPending,
    onCreateInventory: mutate,
  };
};
