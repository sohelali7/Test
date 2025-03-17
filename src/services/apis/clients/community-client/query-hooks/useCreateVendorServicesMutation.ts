import { ICreateVendorServicesResponse, useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * Mutation key for creating vendor services.
 */
const MUT_CREATE_SERVICES = "create-services-mutation-key";

/**
 * Interface defining options for the `useCreateVendorServicesMutation` hook.
 */
interface ICreateServicesOptions {
  /**
   * Callback function to be executed on a successful API response.
   * @param {ICreateVendorServicesResponse} data - The successful response data.
   */
  onSuccessCallback: (data: ICreateVendorServicesResponse) => void;

  /**
   * Optional callback function to be executed when an API error occurs.
   * @param {IApiError} err - The API error object.
   */
  onErrorCallback?: (err: IApiError) => void;
}

/**
 * Custom hook to create vendor services using a mutation.
 *
 * @param {ICreateServicesOptions} options - Configuration options for the mutation.
 * @returns {object} - Returns mutation state and a function to trigger the mutation.
 */
export const useCreateVendorServicesMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: ICreateServicesOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_CREATE_SERVICES],
    networkMode: "always",
    retry: false,
    mutationFn: COMMUNITY_CLIENT.postCreateVendorServices,

    /**
     * Handles a successful API response and executes the provided callback.
     * @param {ICreateVendorServicesResponse} response - The successful response data.
     */
    onSuccess: (response) => {
      onSuccessCallback(response);
    },

    /**
     * Handles an API error, logs it remotely, and executes the provided error callback.
     * @param {IApiError} err - The API error object.
     * @returns {IApiError} - The error object.
     */
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useCreateVendorServicesMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    /** The error object if the mutation fails. */
    error,

    /** Indicates whether the mutation is currently pending. */
    isPending,

    /** Function to trigger the create vendor services mutation. */
    onCreateVendorServices: mutate,
  };
};
