import {   IUpdateRegistrationStatusPayload, IUpdateRegistrationStatusResponseData, useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";


/**
 * This is to track the Account Create mutation keys in react query cache.
 */
const MUT_UPDATE_REGISTRATION_STATUS = "update-booking-status-mutation-key";

interface IUpdateRegistrationStatusOptions {
  onSuccessCallback: (data: IUpdateRegistrationStatusResponseData) => void;
  onErrorCallback?: (err: IApiError) => void;
}


export const useAdminUpdateRegistrationStatusMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: IUpdateRegistrationStatusOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_UPDATE_REGISTRATION_STATUS],
    networkMode: "always", // Even make calls when offline
    retry: false, // For Request, do not retry failed requests.
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: IUpdateRegistrationStatusPayload;
    }) => COMMUNITY_CLIENT.updateRegistrationStatus(id, payload), // Fix: Explicitly pass `id` and `payload`
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useUpdateBookingStatusMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error,
    isPending,
    onUpdateRegistrationStatus: mutate,
  };
};
