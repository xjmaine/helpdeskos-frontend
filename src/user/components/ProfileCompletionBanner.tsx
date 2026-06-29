import { Link } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';
import { ROUTES } from '@/global/constants/routes';

interface Props {
  completion: number;
}

export function ProfileCompletionBanner({ completion }: Props) {
  if (completion >= 100) return null;

  return (
    <div className="flex items-center gap-4 bg-amber-50 border border-amber-200
                    rounded-xl px-5 py-4 mb-6">
      <AlertCircle size={20} className="text-amber-500 shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-amber-800">
          Your profile is {completion}% complete
        </p>
        <p className="text-xs text-amber-600 mt-0.5">
          Complete your profile to unlock all features.
        </p>
        {/* Progress bar */}
        <div className="mt-2 h-1.5 bg-amber-200 rounded-full overflow-hidden w-48">
          <div
            className="h-full bg-amber-500 rounded-full transition-all duration-500"
            style={{ width: `${completion}%` }}
          />
        </div>
      </div>
      <Link
        to={ROUTES.EDIT_PROFILE}
        className="shrink-0 text-xs font-semibold text-amber-700
                   hover:text-amber-900 underline underline-offset-2"
      >
        Complete now
      </Link>
    </div>
  );
}