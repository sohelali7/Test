"use client";

import { VendorHeadingTitle } from "@/components";
import { IconRegistry } from "@/constants"; // Importing icon registry for notification icons
import { notifications } from "@/constants"; // Importing notifications data

/**
 * Notifications Component
 *
 * This component displays a list of notifications inside a styled container.
 * Each notification includes an icon, a title, and a description.
 *
 * @returns {JSX.Element} A component rendering the notifications list.
 */
export function Notifications() {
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
      <div className="bg-white shadow-lg rounded-xl p-[3rem]">
        {/* Heading */}
        <h2 className="text-[1.3rem] 2xl:text-[1.3vw] font-semibold mb-4">
          Notification
        </h2>
        {/* Notifications List */}
        <div className="space-y-3">
          {notifications.map((notification, index) => (
            <div
              key={index}
              className="flex items-start space-x-3 bg-gray-100 p-3 rounded-lg"
            >
              {/* Icon Container */}
              <div className="flex items-start space-x-3 bg-white p-3 2xl:p-[1vw] rounded-lg">
                <IconRegistry.Notification customSize="w-[2rem] 2xl:w-[2vw]" />
              </div>
              {/* Notification Content */}
              <div>
                <h3 className="font-semibold text-[1rem] 2xl:text-[1vw]">
                  {notification.title}
                </h3>
                <p className="text-[1rem] 2xl:text-[1vw] text-gray-600">
                  {notification.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
