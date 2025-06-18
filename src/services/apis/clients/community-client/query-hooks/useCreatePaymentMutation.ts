import { useMutation } from "@tanstack/react-query";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";
import { ICreatePaymentResponseData } from "../types";
import { COMMUNITY_CLIENT } from "../communityClient";


const MUT_CREATE_PAYMENT = "create-payment-mutation-key";

interface ICreatePaymentOptions {
  onSuccessCallback: (data: ICreatePaymentResponseData) => void;
  onErrorCallback?: (err: IApiError) => void;
}

/**
 * Hook to create Stripe payment intent
 */
export const useCreatePaymentMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: ICreatePaymentOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_CREATE_PAYMENT],
    networkMode: "always",
    retry: false,
    mutationFn: COMMUNITY_CLIENT.postCreatePayment, // Call your API client function here

    onSuccess: (response) => {
      onSuccessCallback(response);
    },

    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error: err,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useCreatePaymentMutation",
        message: err?.message,
      });

      onErrorCallback?.(err);
      return err;
    },
  });

  return {
    error,
    isPending,
    onCreatePayment: mutate,
  };
};
