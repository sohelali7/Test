import { useMutation } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";


import { COMMUNITY_CLIENT } from "../communityClient";

/**
 * This is to track the upload images mutation keys in react query cache.
 */
const MUT_UPLOAD_IMAGES_TO_S3 = "upload-images-to-s3-mutation-key";

interface IUploadImagesOptions {
  onSuccessCallback: (data: string[]) => void;
  onErrorCallback?: (err: IApiError) => void;
}

/**
 * This mutation hook uploads images to the S3 bucket and returns their URLs.
 */
export const useUploadImagesToS3Mutation = ({
  onSuccessCallback,
  onErrorCallback,
}: IUploadImagesOptions) => {
  const { mutate, isPending, error } = useMutation({
    mutationKey: [MUT_UPLOAD_IMAGES_TO_S3],
    networkMode: "always", // Ensure requests are made even in offline mode
    retry: false, // Do not retry on failure
    mutationFn: COMMUNITY_CLIENT.uploadImagesToS3, // Function to upload images
    onSuccess: (response) => {
      onSuccessCallback(response);
    },
    onError: (err: IApiError) => {
      // Log error to remote logging system
      errorLogToRemoteUtil({
        error: err,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useUploadImagesToS3Mutation",
        message: err?.message,
      });

      // Call optional error callback
      onErrorCallback?.(err);

      return err;
    },
  });

  return {
    error,
    isPending,
    onUploadImages: mutate,
  };
};
