"use client";
import { IconRegistry } from "@/constants";
import {
  INotification,
  useAuthStore,
  useMarkAsReadNotificationMutation,
  useNotificationsQuery,
} from "@/services";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export function NotificationDropdown() {
  const { activeSession } = useAuthStore();
  const categoryRef = useRef<HTMLDivElement>(null);
  const locationRef = useRef<HTMLDivElement>(null);
  
  const { notifications, isLoading } = useNotificationsQuery();
  console.log("notifications",notifications)

  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const { markNotificationAsRead, isPending } =
    useMarkAsReadNotificationMutation({});

  const unreadCount =
    notifications?.filter((n: INotification) => n.status === "unread").length ||
    0;
  console.log("unreadCount",unreadCount)
  const handleNotificationClick = (notification: INotification) => {
    if (notification.type === "booking") {
      router.push(`/vendor/bookings/${notification.metadata?.bookingId}`);
    }
    setIsOpen(false);
  };

  // const handleViewAll = () => {
  //   router.push("/vendor/notification");
  //   setIsOpen(false);
  // };

  const roleData = activeSession?.user?.role;
  type UserRole = "admin" | "vendor";

  const handleViewAll = (role: UserRole) => {
    const basePath = role === "admin" ? "admin" : "vendor";
    router.push(`/${basePath}/notification`);
    setIsOpen(false);
  };

  const handleBellClick = () => {
    setIsOpen(!isOpen);
    if (unreadCount > 0) {
      markNotificationAsRead();
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        categoryRef.current &&
        !categoryRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
      if (
        locationRef.current &&
        !locationRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={categoryRef} className="relative">
      <button
        onClick={handleBellClick}
        className="relative p-2 2xl:p-6 text-white rounded-lg"
        disabled={isPending}
      >
        <IconRegistry.Notification customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[2vw] 2xl:h-[2vw]" />
        {unreadCount > 0 && (
          <span
            className="absolute -top-1 -right-1 2xl:-top-0 2xl:-right-1 bg-red-500
            2xl:p-5 text-white text-xs 2xl:text-[1.1vw] 
            rounded-full w-5 h-5 flex items-center justify-center"
          >
            {unreadCount}
          </span>
        )}
        {isPending && (
          <span className="absolute -top-1 -left-6 text-xs text-gray-400">
            ...
          </span>
        )}
      </button>
      {isOpen && (
        <div className="absolute md:right-0 mt-4 w-[20rem] 2xl:w-[22vw] bg-white rounded-lg shadow-lg z-50">
          <div className="py-2 pl-2 2xl:py-[1vw] 2xl:pl-[0.5vw] border-b">
            <div className="flex justify-between items-center">
              <h3 className="text-lg 2xl:text-[1.1vw] font-semibold">
                Notifications
              </h3>
            </div>
          </div>

          <div className="max-h-96 overflow-y-auto 2xl:text-[1.1vw]">
            {isLoading ? (
              <div className="p-4 text-center text-gray-500">Loading...</div>
            ) : !notifications || notifications.length === 0 ? (
              <div className="p-4 text-center text-gray-500">
                No notifications
              </div>
            ) : (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  onClick={() => handleNotificationClick(notification)}
                  className={`p-4 border-b cursor-pointer hover:bg-gray-50 ${
                    notification.status === "unread" ? "bg-blue-50" : ""
                  }`}
                >
                  <h4 className="font-medium">{notification.title}</h4>
                  <p className="text-[1rem] 2xl:text-[1vw] text-gray-600">
                    {notification.message}
                  </p>
                  <p className="text-xs 2xl:text-[1vw] text-gray-400 mt-1">
                    {new Date(notification.created_at).toLocaleDateString()}
                  </p>
                </div>
              ))
            )}
          </div>

          <button
            onClick={() => handleViewAll(roleData as UserRole)}
            className="w-full text-center 2xl:text-[1.2vw] text-customPurple hover:text-customLightPurple"
          >
            View all notifications
          </button>
        </div>
      )}
    </div>
  );
}
