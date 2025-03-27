import { IUpdateAddressPayload, IUpdateAddressResponseData, useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";


/**
 * This is to track the Account Create mutation keys in react query cache.
 */
const MUT_UPDATE_ADDRESS = "update-address-mutation-key";

interface IUpdateAddressOptions {
  onSuccessCallback: (data: IUpdateAddressResponseData) => void;
  onErrorCallback?: (err: IApiError) => void;
}


export const useUpdateAddressMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: IUpdateAddressOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_UPDATE_ADDRESS],
    networkMode: "always", // Even make calls when offline
    retry: false, // For login Request, do not retry failed requests.
    mutationFn: ({ id, payload }: { id: string; payload: IUpdateAddressPayload }) =>
        COMMUNITY_CLIENT.updateAddress(id, payload), // ✅ Fix: Explicitly pass `id` and `payload`
      onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useUpdateAddressMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error,
    isPending,
    onUpdateAddress: mutate,
  };
};
