import { useState } from 'react';
import { Bell } from 'lucide-react';
import { useNotificationStore } from '@/global/store/notificationStore';
import { NotificationPanel } from './NotificationPanel';

export function NotificationBell() {
  const unreadCount = useNotificationStore(s => s.unreadCount);
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        className="relative p-2.5 rounded-xl text-gray-500 hover:bg-gray-100
                   transition-colors"
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center
                           justify-center rounded-full bg-red-500 text-white
                           text-[10px] font-bold">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>
      <NotificationPanel open={open} onClose={() => setOpen(false)} />
    </div>
  );
}