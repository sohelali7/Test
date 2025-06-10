import { ICommonApiResponse, useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the useVerifyOTPMutation keys in react  cache.
 */
const MUT_USER_VERIFY_OTP = "user-verify-otp-mutation-key";

interface IVerifyOtpOptions {
  onSuccessCallback: (data: ICommonApiResponse) => void;
  onErrorCallback?: (err: IApiError) => void;
}

/**
 * useVerifyOTPMutation hook
 */
export const useVerifyOTPMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: IVerifyOtpOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_USER_VERIFY_OTP],
    networkMode: "always", // Even make calls when offline
    retry: false, // For login Request, do not retry failed requests.
    mutationFn: COMMUNITY_CLIENT.otpVerify,
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useVerifyOtpMutation",
        message: error?.message,
      });
      onErrorCallback?.(err);
      return err;
    },
  });

  return {
    error,
    isPending,
    onVerifyOtp: mutate,
  };
};
