import {
  IAddVendorCustomerListResponse,
  TAddVendorCustomerListResponseData,
  TAdminCustomerListResponseData,
  useMutation,
} from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * Mutation key for tracking vendor product list updates in React Query cache.
 */
const MUT_VENDOR_CUSTOMER_UPDATE__LIST =
  "vendor-update-product-list-mutation-key";

interface ICreateVendorCustomerListOptions {
  onSuccessCallback: (
    data:
       TAddVendorCustomerListResponseData
      | TAdminCustomerListResponseData
      | IAddVendorCustomerListResponse
  ) => void;
  onErrorCallback?: (err: IApiError) => void;
}

/**
 * Custom hook to update the vendor's product list using a mutation.
 *
 * This hook handles API interactions for updating a vendor's product list,
 * logs errors remotely, and provides success/error callbacks.
 */
export const useUpdateVendorCustomerListMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: ICreateVendorCustomerListOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_VENDOR_CUSTOMER_UPDATE__LIST],
    networkMode: "always",
    retry: false,
    mutationFn: COMMUNITY_CLIENT.putVendorCustomerList,

    onSuccess: (response) => {
      onSuccessCallback(response);
    },

    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useUpdateVendorCustomerListMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);
      return err;
    },
  });

  return {
    error,
    isPending,
    onUpdateVendorCustomerList: mutate,
  };
};
