import { Inbox, type LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  message?: string;
  icon?: LucideIcon;
  action?: React.ReactNode;
}

export function EmptyState({
  message = 'Nothing here yet.',
  icon: Icon = Inbox,
  action,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="p-4 bg-gray-100 rounded-full mb-4">
        <Icon size={28} className="text-gray-400" />
      </div>
      <p className="text-sm text-gray-500 max-w-xs">{message}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}