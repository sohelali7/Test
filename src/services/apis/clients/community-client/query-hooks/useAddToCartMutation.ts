import { ICartItemResponse, useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";
import { COMMUNITY_CLIENT } from "../communityClient";


const MUT_ADD_TO_CART_KEY = "cart-add-product-mutation-key";

interface IAddToCartMutationOptions {
  onSuccessCallback: (data: ICartItemResponse) => void;
  onErrorCallback?: (err: IApiError) => void;
}

export const useAddToCartMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: IAddToCartMutationOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_ADD_TO_CART_KEY],
    networkMode: "always",
    retry: false,
    mutationFn:  COMMUNITY_CLIENT.postAddToCart,
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useAddToCartMutation",
        message: err?.message,
      });

      onErrorCallback?.(err);
      return err;
    },
  });

  return {
    error,
    isPending,
    onAddToCart: mutate,
  };
};
