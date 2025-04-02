import { useMutation } from "@tanstack/react-query";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";
import {  IDeleteAddressResponse } from "@/services";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * Mutation key for deleting a customer address in react-query cache.
 */
const MUT_DELETE_CUSTOMER_ADDRESS = "delete-customer-address-mutation-key";

interface IDeleteCustomerAddressOptions {
  onSuccessCallback: (data: IDeleteAddressResponse) => void;
  onErrorCallback?: (err: IApiError) => void;
}

/**
 * Hook to delete a customer address.
 */
export const useDeleteCustomerAddressMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: IDeleteCustomerAddressOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_DELETE_CUSTOMER_ADDRESS],
    networkMode: "always", // Ensure API calls even if offline
    retry: false, // No retries for delete requests
    mutationFn: COMMUNITY_CLIENT.deleteCustomerAddressById,
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error: err,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useDeleteCustomerAddressMutation",
        message: err?.message,
      });

      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error,
    isPending,
    onDeleteCustomerAddress: mutate,
  };
};
