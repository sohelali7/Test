import { IVendorDeleteProductResponse, useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is the mutation key used to track the vendor delete product mutation
 * in the React Query cache.
 */
const MUT_VENDOR_DELETE_PRODUCT = "vendor-delete-product-mutation-key";

/**
 * Interface for options that can be passed to the useVendorDeleteProductMutation hook.
 */
interface IVendorDeleteProductOptions {
  /**
   * Callback function that gets executed when the mutation succeeds.
   * @param data - The response data from the delete API call.
   */
  onSuccessCallback: (data: IVendorDeleteProductResponse) => void;

  /**
   * Optional callback function that gets executed if the mutation fails.
   * @param err - The error object containing details about the failure.
   */
  onErrorCallback?: (err: IApiError) => void;
}

/**
 * Custom React hook to handle vendor product deletion using React Query mutation.
 *
 * This hook makes an API call to delete a vendor's product by its ID.
 * It uses COMMUNITY_CLIENT.deleteProductById as the mutation function.
 *
 * @param onSuccessCallback - Function to be executed upon successful deletion.
 * @param onErrorCallback - Optional function to handle errors in case of failure.
 *
 * @returns An object containing:
 *  - error: The error object if the mutation fails.
 *  - isPending: A boolean indicating if the mutation is in progress.
 *  - onDeleteProduct: The function to trigger the mutation (delete request).
 */
export const useVendorDeleteProductMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: IVendorDeleteProductOptions) => {
  
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_VENDOR_DELETE_PRODUCT], 
    networkMode: "always", 
    retry: false, 
    mutationFn: COMMUNITY_CLIENT.deleteProductById,
    onSuccess: (response) => {
      
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
     
      errorLogToRemoteUtil({
        error, 
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL, 
        errorTitle: "Error in useVendorDeleteProductMutation", 
        message: error?.message, 
      });

      
      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error, 
    isPending, 
    onDeleteProduct: mutate, 
  };
};
