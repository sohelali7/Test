import { useMutation, useQueryClient } from "@/services";
import { ErrorEventsEnum, errorLogToRemoteUtil, IApiError } from "@/utils";
import { COMMUNITY_CLIENT } from "../communityClient";
import { INotificationsResponse } from "../types";

const MARK_NOTIFICATION_AS_READ_MUTATION_KEY = "mark-notification-as-read";

/**
 * Options for handling mutation callbacks
 */
interface IMarkNotificationAsReadOptions {
  onSuccessCallback?: (data: INotificationsResponse) => void;
  onErrorCallback?: (err: IApiError) => void;
}

/**
 * Custom mutation hook to mark all notifications as read
 */
export const useMarkAsReadNotificationMutation = ({
  onSuccessCallback,
  onErrorCallback,
}: IMarkNotificationAsReadOptions) => {
  const queryClient = useQueryClient();

  const {
    mutate,
    isPending,
    error,
  } = useMutation({
    mutationKey: [MARK_NOTIFICATION_AS_READ_MUTATION_KEY],
    mutationFn: () => COMMUNITY_CLIENT.updateMarkAsReadNotification(),
    networkMode: "always",
    retry: false,
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["notifications-query-key"] });
      onSuccessCallback?.(response);
    },
    onError: (err: IApiError) => {
      errorLogToRemoteUtil({
        error: err,
        errorCode: ErrorEventsEnum.ERROR_IN_API_CALL,
        errorTitle: "Error in useMarkNotificationAsReadMutation",
        message: err?.message,
      });
      onErrorCallback?.(err);
    },
  });

  return {
    error,
    isPending,
    markNotificationAsRead: mutate,
  };
};
