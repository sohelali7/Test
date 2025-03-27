import { IDeleteSaveCardResponse, useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the login mutation keys in react query cache.
 */
const MUT_CUSTOMER_DELETE_SAVE_CARD = "customer-delete-save-card-mutation-key";

interface IDeleteSaveCardOptions {
  onSuccessCallback: (data: IDeleteSaveCardResponse) => void;
  onErrorCallback?: (err: IApiError) => void;
}

/**
 * This register the user or vender to carpet market.
 */
export const useDeleteSaveItemMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: IDeleteSaveCardOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_CUSTOMER_DELETE_SAVE_CARD ],
    networkMode: "always", // Even make calls when offline
    retry: false, // For login Request, do not retry failed requests.
    mutationFn: COMMUNITY_CLIENT.deleteSaveCardById,
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useDeleteSaveItemMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error,
    isPending,
    onDeleteSaveCard: mutate,
  };
};
