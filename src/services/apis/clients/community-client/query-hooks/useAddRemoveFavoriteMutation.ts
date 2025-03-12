import { useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";
import {ICreateWishListResponseData} from "../types";

/**
 * This is to track the login mutation keys in react query cache.
 */
const MUT_CREATE_WISHLIST = "create-wishlist-mutation-key";

interface ICreateWishListOptions {
  onSuccessCallback: (data: ICreateWishListResponseData) => void;
  onErrorCallback?: (err: IApiError) => void;
}

/**
 * This user WishList. 
 */
export const useAddRemoveFavoriteMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: ICreateWishListOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_CREATE_WISHLIST],
    networkMode: "always", // Even make calls when offline
    retry: false, // For login Request, do not retry failed requests.
    mutationFn: COMMUNITY_CLIENT.postAddRemoveWishList,
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useCreateWishListMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error,
    isPending,
    onCreateWishList: mutate,
  };
};
