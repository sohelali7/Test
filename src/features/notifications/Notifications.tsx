"use client";

import { VendorHeadingTitle } from "@/components";
import { IconRegistry } from "@/constants";
import { useRouter } from "next/navigation";
import { INotification, useNotificationsQuery } from "@/services";

/**
 * Notifications Component
 *
 * This component displays a list of notifications inside a styled container.
 * Each notification includes an icon, a title, and a description.
 *
 * @returns {JSX.Element} A component rendering the notifications list.
 */
export function Notifications() {
  const router = useRouter();
  const { notifications, isLoading } = useNotificationsQuery();

  const handleNotificationClick = (notification: INotification) => {
    if (notification.type === "booking") {
      router.push(`/vendor/bookings/${notification.metadata?.bookingId}`);
    }
  };

  return (
    <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
      {/* Notification Container */}
      <VendorHeadingTitle
        title="Notifications"
        breadcrumbs={[
          { label: "Dashboard", href: "#" },
          { label: "Notifications" },
        ]}
      />
      <div className="bg-white shadow-lg rounded-xl p-[2rem]">
        {/* Heading */}
        <h2 className="text-[1.3rem] 2xl:text-[1.3vw] font-semibold mb-6">
          Notifications
        </h2>

        {/* Notifications List */}
        <div className="space-y-3 max-h-[32rem] overflow-y-auto  2xl:text-[1.2vw]">
          {isLoading ? (
            <div className="text-center text-gray-500 py-8">Loading...</div>
          ) : !notifications || notifications.length === 0 ? (
            <div className="text-center text-gray-500 py-8">
              No notifications
            </div>
          ) : (
            notifications.map((notification) => (
              <div
                key={notification.id}
                onClick={() => handleNotificationClick(notification)}
                className={`flex items-start space-x-3 p-3 rounded-lg cursor-pointer transition hover:bg-gray-50 ${
                  notification.status === "unread"
                    ? "bg-blue-50"
                    : "bg-gray-100"
                }`}
              >
                {/* Icon */}
                <div className="bg-white p-3 2xl:p-[1vw] rounded-lg">
                  <IconRegistry.Notification customSize="w-[2rem] 2xl:w-[2vw]" />
                </div>

                {/* Notification Content */}
                <div className="flex-1">
                  <h3 className="font-semibold text-[1rem] 2xl:text-[1vw]">
                    {notification.title}
                  </h3>
                  <p className="text-[1rem] 2xl:text-[1vw] text-gray-600">
                    {notification.message}
                  </p>

                  {/* Optional: Date fallback to created_at if metadata.date is missing */}
                  <p className="text-sm text-gray-400 mt-1">
                    {notification.metadata?.date
                      ? notification.metadata.date
                      : new Date(notification.created_at).toLocaleString()}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
