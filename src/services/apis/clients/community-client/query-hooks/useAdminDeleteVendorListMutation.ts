import {  IDeleteVendorListResponse, useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the login mutation keys in react query cache.
 */
const MUT_ADMIN_DELETE_LIST = "vendor-delete-mutation-key";

interface IDeleteVendorList {
  onSuccessCallback: (data: IDeleteVendorListResponse) => void;
  onErrorCallback?: (error: IApiError) => void;
}
  
/**
 * This register the user or vender to carpet market.
 */
export const useAdminDeleteVendorListMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: IDeleteVendorList) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_ADMIN_DELETE_LIST],
    networkMode: "always", // Even make calls when offline
    retry: false, // For login Request, do not retry failed requests.
    mutationFn: COMMUNITY_CLIENT.deleteVendorListById,
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useAdminDeleteVendorListMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error,
    isPending,
    onDeleteVendorList: mutate,
  };
};
