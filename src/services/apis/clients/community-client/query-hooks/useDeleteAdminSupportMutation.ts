import {  IDeleteSupportResponse, useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the login mutation keys in react query cache.
 */
const MUT_ADMIN_DELETE_SUPPORT = "admin-delete-management-mutation-key";

interface IDeleteSupportOptions {
  onSuccessCallback: (data: IDeleteSupportResponse) => void;
  onErrorCallback?: (error: IApiError) => void;
}
  
/**
 * This support  the  Admin to asrae market.
 */
export const useDeleteAdminSupportMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: IDeleteSupportOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_ADMIN_DELETE_SUPPORT],
    networkMode: "always", // Even make calls when offline
    retry: false, // For login Request, do not retry failed requests.
    mutationFn: COMMUNITY_CLIENT.deleteSupportById,
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useDeleteAdminSupportMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error,
    isPending,
    onDeleteSupport: mutate,
  };
};
