import { IDeleteOrderResponse,useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the login mutation keys in react query cache.
 */
const MUT_DELETE_ORDER = "delete-order-mutation-key";

interface IDeleteProductOptions {
  onSuccessCallback: (data: IDeleteOrderResponse) => void;
  onErrorCallback?: (error: IApiError) => void;
}
  
/**
 * This register the user or vender to carpet market.
 */
export const useDeleteOrderMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: IDeleteProductOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_DELETE_ORDER ],
    networkMode: "always", // Even make calls when offline
    retry: false, // For login Request, do not retry failed requests.
    mutationFn: COMMUNITY_CLIENT.deleteOrderById,
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useDeleteOrderMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error,
    isPending,
    onDeleteOrder: mutate,
  };
};
