import { Link, Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { ROUTES } from '../constants/routes';
import { Spinner } from '../components/Spinner';
import { ArrowLeft } from 'lucide-react';

export function AuthLayout() {
  const { isAuthenticated, isInitializing } = useAuthStore();

  if (isInitializing) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Spinner size="xl" className="text-brand-600" />
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to={ROUTES.DASHBOARD} replace />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-brand-50
                    flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Link
          to={ROUTES.LANDING}
          className="inline-flex items-center gap-1.5 text-sm text-gray-500
                     hover:text-brand-600 transition-colors mb-6"
        >
          <ArrowLeft size={14} />
          Back to Home
        </Link>
        <div className="mb-8 text-center">
          <Link to={ROUTES.LANDING} className="inline-flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center
                            justify-center">
              <span className="text-white font-bold text-sm">H</span>
            </div>
            <span className="text-xl font-bold text-gray-900">HelpdeskOS</span>
          </Link>
        </div>
        <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/60
                        border border-gray-100 p-6 sm:p-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
}