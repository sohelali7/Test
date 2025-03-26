// Import necessary dependencies and types
import { TCustomerCreateAddressResponseData, useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";

// Define a constant key for mutation tracking
const MUT_CREATE_ADDRESS = "create-address-mutation-key";

// Define the interface for options to be passed to the hook
interface ICreateCustomerAddAddressOptions {
  onSuccessCallback: (data: TCustomerCreateAddressResponseData) => void; // Function to handle successful API response
  onErrorCallback?: (err: IApiError) => void; // Optional function to handle errors
}

/**
 * Custom hook to create a vendor product using mutation
 * Handles API calls, success, and error responses
 */
export const useCustomerAddAddressMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: ICreateCustomerAddAddressOptions) => {
  // useMutation is used to handle API requests with mutation functionality
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_CREATE_ADDRESS], // Unique key for caching and tracking mutation state
    networkMode: "always", // Ensures API calls are made even when offline
    retry: false, // Disables automatic retrying of failed requests
    mutationFn: COMMUNITY_CLIENT.postAddCustomerAddress, // API function to create vendor product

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
        errorTitle: "Error in useCustomerAddAddressMutation", // Error title for tracking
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
    onCreateCustomerAddAddressOptions: mutate, // Function to trigger the API request
  };
};
