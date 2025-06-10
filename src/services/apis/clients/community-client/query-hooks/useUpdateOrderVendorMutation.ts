import {
  IUpdateOrderVendorResponse,
  useMutation,
} from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the Account Create mutation keys in react query cache.
 */
const MUT_UPDATE_ORDER_VENDOR = "update-order-vendor-mutation-key";

interface IUpdateAddressOptions {
  onSuccessCallback: (data: IUpdateOrderVendorResponse) => void;
  onErrorCallback?: (err: IApiError) => void;
}

export const useUpdateOrderVendorMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: IUpdateAddressOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_UPDATE_ORDER_VENDOR],
    networkMode: "always", // Even make calls when offline
    retry: false, // For login Request, do not retry failed requests.
    mutationFn: COMMUNITY_CLIENT.updateAssignOrderVendor, // Fix: Explicitly pass `id` and `payload`
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useUpdateVendorMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error,
    isPending,
    onUpdateOrdervendor: mutate,
  };
};
