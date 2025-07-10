import {
  
  IUpdateSupportStatusPayload,
  IUpdateSupportStatusResponseData,
  useMutation,
} from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the Account Create mutation keys in react query cache.
 */
const MUT_UPDATE_SUPPORT_STATUS = "update-support-status-mutation-key";

interface IUpdateSupportStatusOptions {
  onSuccessCallback: (data: IUpdateSupportStatusResponseData) => void;
  onErrorCallback?: (err: IApiError) => void;
}

export const useUpdateSupportStatusMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: IUpdateSupportStatusOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_UPDATE_SUPPORT_STATUS],
    networkMode: "always", // Even make calls when offline
    retry: false, // For Request, do not retry failed requests.
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: IUpdateSupportStatusPayload;
    }) => COMMUNITY_CLIENT.updateSupportStatus(id, payload), // Fix: Explicitly pass `id` and `payload`
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useUpdateSupportStatusMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error,
    isPending,
    onUpdateSupportStatus: mutate,
  };
};
