import { TSupportMessageResponseData, useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";


/**
 * This is to track the login mutation keys in react query cache.
 */
const MUT_ADD_SUPPORT_MESSAGE = "support-message-mutation-key";

interface ICreateSupportMessageOptions {
  onSuccessCallback: (data: TSupportMessageResponseData) => void;
  onErrorCallback?: (err: IApiError) => void;
}

/**
 *
 * This 
**/

export const useCreateSupportMessageMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: ICreateSupportMessageOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_ADD_SUPPORT_MESSAGE],
    networkMode: "always", // Even make calls when offline
    retry: false, // For login Request, do not retry failed requests.
    mutationFn: COMMUNITY_CLIENT.postSupportMessage,
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useCreateSupportMessageMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error,
    isPending,
    onSupportMessage: mutate,
  };
};
