import { IconRegistry } from '@/constants';
import {  INotification, useNotificationsQuery } from '@/services';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export function NotificationDropdown() {
    const { notifications, isLoading } = useNotificationsQuery();
    const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const unreadCount = notifications?.filter((n: INotification) => n.status === "unread").length || 0;

  const handleNotificationClick = (notification: INotification) => {
    if (notification.type === 'booking') {
      router.push(`/vendor/bookings/${notification.metadata?.bookingId}`);
    }
    setIsOpen(false);
  };

  const handleViewAll = () => {
    router.push('/vendor/notification');
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-white hover:bg-customLightPurple rounded-lg"
      >
        <IconRegistry.Notification customSize="w-[1.5rem] h-[1.5rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg z-50">
          <div className="p-4 border-b">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold">Notifications</h3>
            </div>
          </div>

          <div className="max-h-96 overflow-y-auto">
  {isLoading ? (
    <div className="p-4 text-center text-gray-500">Loading...</div>
  ) : !notifications || notifications.length === 0 ? (
    <div className="p-4 text-center text-gray-500">No notifications</div>
  ) : (
    notifications.map((notification) => (
      <div
        key={notification.id}
        onClick={() => handleNotificationClick(notification)}
        className={`p-4 border-b cursor-pointer hover:bg-gray-50 ${
          notification.status === 'unread' ? 'bg-blue-50' : ''
        }`}
      >
        <h4 className="font-medium">{notification.title}</h4>
        <p className="text-sm text-gray-600">{notification.message}</p>
        <p className="text-xs text-gray-400 mt-1">
          {new Date(notification.created_at).toLocaleDateString()}
        </p>
      </div>
    ))
  )}
</div>


          <div className="p-4 border-t">
            <button
              onClick={handleViewAll}
              className="w-full text-center text-customPurple hover:text-customLightPurple"
            >
              View all notifications
            </button>
          </div>
        </div>
      )}
    </div>
  );
} 