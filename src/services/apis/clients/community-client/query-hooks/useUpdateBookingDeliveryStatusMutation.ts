import {
  IUpdateBookingDeliveryStatusPayload,
  IUpdateBookingDeliveryStatusResponseData,
  useMutation,
} from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the Account Create mutation keys in react query cache.
 */
const MUT_UPDATE_BOOKING_DELIVERY_STATUS =
  "update-booking-delivery-status-mutation-key";

interface IUpdateBookingStatusOptions {
  onSuccessCallback: (data: IUpdateBookingDeliveryStatusResponseData) => void;
  onErrorCallback?: (err: IApiError) => void;
}

export const useUpdateBookingDeliveryStatusMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: IUpdateBookingStatusOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_UPDATE_BOOKING_DELIVERY_STATUS],
    networkMode: "always", // Even make calls when offline
    retry: false, // For Request, do not retry failed requests.
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: IUpdateBookingDeliveryStatusPayload;
    }) => COMMUNITY_CLIENT.updateBookingDeliveryStatus(id, payload), // Fix: Explicitly pass `id` and `payload`
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useUpdateBookingDeliveryStatusMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error,
    isPending,
    onUpdateBookingDeliveryStatus: mutate,
  };
};
