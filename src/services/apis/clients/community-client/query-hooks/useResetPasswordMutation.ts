import { ICommonApiResponse, useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";
import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the login mutation keys in react query cache.
 */
const MUT_USER_CREATE_PASSWORD = "user-create-new-password-mutation-key";

//interface for ICreatePasswordOptions
interface ICreatePasswordOptions {
  onSuccessCallback: (data: ICommonApiResponse) => void;
  onErrorCallback?: (err: IApiError) => void;
}

/**
 * This register the user or vender to carpet market.
 */
export const useResetPasswordMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: ICreatePasswordOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_USER_CREATE_PASSWORD],
    networkMode: "always", // Even make calls when offline
    retry: false, // For login Request, do not retry failed requests.
    mutationFn: COMMUNITY_CLIENT.resetPassword,
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useCreatePasswordMutation",
        message: error?.message,
      });
      onErrorCallback?.(err);
      return err;
    },
  });

  return {
    error,
    isPending,
    onResetPassword: mutate,
  };
};
