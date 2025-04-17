import { IDeleteProductResponse, useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the login mutation keys in react query cache.
 */
const MUT_VENDOR_DELETE_BOOKING = "vendor-delete-booking-mutation-key";

interface IDeleteProductOptions {
  onSuccessCallback: (data: IDeleteProductResponse) => void;
  onErrorCallback?: (error: IApiError) => void;
}
  
/**
 * This register the user or vender to carpet market.
 */
export const useDeleteBookingMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: IDeleteProductOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_VENDOR_DELETE_BOOKING ],
    networkMode: "always", // Even make calls when offline
    retry: false, // For login Request, do not retry failed requests.
    mutationFn: COMMUNITY_CLIENT.deleteBookingById,
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useDeleteBookingMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error,
    isPending,
    onDeleteBooking: mutate,
  };
};
