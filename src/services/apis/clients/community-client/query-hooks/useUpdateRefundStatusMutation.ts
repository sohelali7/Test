import {
  IUpdateRefundStatusPayload,
  IUpdateRefundStatusResponseData,
  useMutation,
} from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the Account Create mutation keys in react query cache.
 */
const MUT_UPDATE_REFUND_STATUS = "update-booking-delivery-status-mutation-key";

interface IUpdateRefundStatusOptions {
  onSuccessCallback: (data: IUpdateRefundStatusResponseData) => void;
  onErrorCallback?: (err: IApiError) => void;
}

export const useUpdateRefundStatusMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: IUpdateRefundStatusOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_UPDATE_REFUND_STATUS],
    networkMode: "always", // Even make calls when offline
    retry: false, // For Request, do not retry failed requests.
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: IUpdateRefundStatusPayload;
    }) => COMMUNITY_CLIENT.updateRefundStatus(id, payload), // Fix: Explicitly pass `id` and `payload`
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useUpdateRefundStatusMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error,
    isPending,
    onUpdateRefundStatus: mutate,
  };
};
