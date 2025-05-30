import {  ICommonApiResponse, useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the Send Email Mutation  keys in react query cache.
 */
const MUT_SEND_EMAIL = "user-send-email-mutation-key";

//interface for ISendEmailOptions
interface ISendEmailOptions {
  onSuccessCallback: (data: ICommonApiResponse) => void;
  onErrorCallback?: (err: IApiError) => void;
}

/**
 * useSendEmailMutation hook
 */
export const useSendEmailMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: ISendEmailOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_SEND_EMAIL],
    networkMode: "always", // Even make calls when offline
    retry: false, // For login Request, do not retry failed requests.
    mutationFn: COMMUNITY_CLIENT.sendMail,
    onSuccess: (data) => {
      onSuccessCallback(data);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useSendEmailMutation",
        message: error?.message,
      });
      onErrorCallback?.(err);
      return err;
    },
  });

  return {
    error,
    isPending,
    submitSendEmail: mutate,
  };
};


