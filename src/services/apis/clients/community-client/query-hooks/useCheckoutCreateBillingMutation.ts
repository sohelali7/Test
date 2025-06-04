// Import necessary dependencies and types
import {  ICreateBillingResponseData, useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";

// Define a constant key for mutation tracking
const MUT_CREATE_BILLING = "create-billing-mutation-key";

// Define the interface for options to be passed to the hook
interface ICreateBillingOptions {
  onSuccessCallback: (data: ICreateBillingResponseData) => void; // Function to handle successful API response
  onErrorCallback?: (err: IApiError) => void; // Optional function to handle errors
}

/**
 * Handles API calls, success, and error responses
 */
export const useCheckoutCreateBillingMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: ICreateBillingOptions) => {
  // useMutation is used to handle API requests with mutation functionality
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_CREATE_BILLING], // Unique key for caching and tracking mutation state
    networkMode: "always", // Ensures API calls are made even when offline
    retry: false, // Disables automatic retrying of failed requests
    mutationFn: COMMUNITY_CLIENT.postCreateBilling, // API function to create booking

    // Handle successful API response
    onSuccess: (response) => {
      onSuccessCallback(response); // Call the provided success callback function
    },

    // Handle API errors
    onError: (err: IApiError) => {
      // Log error details to a remote monitoring service
      errorLogToRemoteUtil({
        error, // Error object
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL, // Custom error event identifier
        errorTitle: "Error in useCheckoutCreateBillingMutation", // Error title for tracking
        message: error?.message, // Error message details
      });

      // Call the optional error callback function if provided
      onErrorCallback?.(err);

      return err; // Return the error object
    },
  });

  // Return mutation-related properties and functions for external use
  return {
    error, // API error state
    isPending, // Boolean indicating whether the request is in progress
    onCreateBilling: mutate, // Function to trigger the API request
  };
};
