import { Search, Menu } from 'lucide-react';
import { NotificationBell } from '@/notification/components/NotificationBell';

interface TopbarProps {
  onMenuClick?: () => void;
}

export function Topbar({ onMenuClick }: TopbarProps) {
  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center
                       gap-3 px-4 md:px-6 shrink-0">
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 rounded-xl text-gray-500 hover:bg-gray-100
                   transition-colors"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      <div className="relative flex-1 md:flex-initial">
        <div className="relative hidden md:block">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="search"
            placeholder="Search tickets..."
            className="pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200
                       rounded-lg w-48 lg:w-64 focus:outline-none focus:ring-2
                       focus:ring-brand-500 focus:border-brand-500
                       focus:bg-white transition-all"
          />
        </div>
      </div>

      <div className="ml-auto">
        <NotificationBell />
      </div>
    </header>
  );
}