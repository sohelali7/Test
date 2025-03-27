import { useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";
import { TAddCustomerAccountResponseData } from "../types";

/**
 * Mutation key for updating customer accounts.
 * This is used to track the mutation in React Query's cache.
 */
const MUT_CUSTOMER_UPDATE_ACCOUNT = "customer-update-account-mutation-key";

interface ICreateCustomerAccountOptions {
  /**
   * Callback function to execute when the mutation is successful.
   * @param data - Response data from the API upon success.
   */
  onSuccessCallback: (data: TAddCustomerAccountResponseData) => void;

  /**
   * Optional callback function to handle errors during mutation.
   * @param err - The API error object.
   */
  onErrorCallback?: (err: IApiError) => void;
}

/**
 * Custom hook to update a customer account.
 *
 * This hook allows updating customer or vendor account details on Asrae Market.
 * It utilizes React Query's `useMutation` to manage API requests.
 *
 * @param {ICreateCustomerAccountOptions} options - Callbacks for success and error handling.
 * @returns {Object} - Contains mutation state and function to trigger the update.
 */
export const useUpdateCustomerAccountMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: ICreateCustomerAccountOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_CUSTOMER_UPDATE_ACCOUNT],

    networkMode: "always",

    retry: false,

    mutationFn: COMMUNITY_CLIENT.putCustomerAccount,

    onSuccess: (response) => {
      onSuccessCallback(response);
    },

    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useUpdateCustomerAccountMutation",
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
