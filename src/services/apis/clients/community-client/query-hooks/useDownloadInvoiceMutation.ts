import { useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";

import { COMMUNITY_CLIENT } from "../communityClient";
import { IInvoice } from "../types";

/**
 * This is to track the login mutation keys in react query cache.
 */
const MUT_VENDOR_DOWNLOAD_INVOICE_KEY = "vendor-download-invoice-mutation-key";

interface ICreateSubCategoryOptions {
  onSuccessCallback: (data: IInvoice) => void;
  onErrorCallback?: (err: IApiError) => void;
}

/**
 * This register the user or vender to carpet market.
 */
export const useDownloadInvoiceMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: ICreateSubCategoryOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_VENDOR_DOWNLOAD_INVOICE_KEY],
    networkMode: "always", // Even make calls when offline
    retry: false, // For login Request, do not retry failed requests.
    mutationFn: COMMUNITY_CLIENT.postDownloadInvoice,
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useDownloadInvoiceMutation",
        message: error?.message,
      });

      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error,
    isPending,
    onDownloadInvoice: mutate,
  };
};
