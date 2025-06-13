import { useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";
import { TVendorInventoryResponseData } from "../types";
 
/**
 * Mutation key for vendor account update operation.
 * This key is used to track the mutation in the React Query cache.
 */
const MUT_VENDOR_UPDATE_ACCOUNT = "vendor-update-account-mutation-key";

interface ICreateVendorAccountOptions {
  /**
   * Callback function to execute on successful vendor account update.
   * @param data - The updated vendor inventory response data.
   */
  onSuccessCallback: (data: TVendorInventoryResponseData) => void;

  /**
   * Optional callback function to execute when an error occurs.
   * @param err - The API error object.
   */
  onErrorCallback?: (err: IApiError) => void;
}

/**
 * Custom hook to update a vendor's account information.
 * Uses React Query's `useMutation` to send a PUT request.
 *
 * @param {ICreateVendorAccountOptions} options - Success and error callbacks.
 * @returns An object containing the error, loading state, and mutation function.
 */
export const useUpdateVendorAccountMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: ICreateVendorAccountOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_VENDOR_UPDATE_ACCOUNT],
    networkMode: "always",
    retry: false,
    mutationFn: COMMUNITY_CLIENT.putVendorAccount,
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useUpdateVendorAccountMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);
      return err;
    },
  });

  return {
    error,
    isPending,
    onUpdateAccount: mutate,
  };
};
