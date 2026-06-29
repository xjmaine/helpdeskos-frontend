import { useEffect, useState } from 'react';
import { Monitor, Smartphone, Trash2, Shield } from 'lucide-react';
import { Button } from '@/global/components/Button';
import { Spinner } from '@/global/components/Spinner';
import { EmptyState } from '@/global/components/EmptyState';
import { toast } from '@/global/components/Toast';
import { formatDateTime, formatRelative } from '@/global/utils/dateUtils';
import { getSessions, revokeSession } from '@/auth/api/authApi';
import { logoutAllDevices } from '@/auth/api/authApi';
import { clearAccessToken } from '@/global/utils/tokenUtils';
import { useAuthStore } from '@/global/store/authStore';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/global/constants/routes';
import type { SessionResponse } from '@/global/types';

export function SessionsPage() {
  const navigate  = useNavigate();
  const clearUser = useAuthStore(s => s.clearUser);
  const [sessions, setSessions] = useState<SessionResponse[]>([]);
  const [loading, setLoading]   = useState(true);
  const [revoking, setRevoking] = useState<string | null>(null);
  const [loggingOut, setLoggingOut] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await getSessions();
      setSessions(data);
    } catch {
      toast.error('Failed to load sessions.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleRevoke = async (id: string) => {
    setRevoking(id);
    try {
      await revokeSession(id);
      toast.success('Session revoked.');
      setSessions(s => s.filter(x => x.id !== id));
    } catch {
      toast.error('Failed to revoke session.');
    } finally {
      setRevoking(null);
    }
  };

  const handleLogoutAll = async () => {
    if (!confirm('Sign out from all devices?')) return;
    setLoggingOut(true);
    try {
      await logoutAllDevices();
      clearAccessToken();
      clearUser();
      navigate(ROUTES.LOGIN);
    } catch {
      toast.error('Failed to sign out all devices.');
      setLoggingOut(false);
    }
  };

  const isMobile = (deviceInfo: string) =>
    /mobile|android|iphone|ipad/i.test(deviceInfo);

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Active Sessions</h1>
          <p className="text-sm text-gray-500 mt-1">
            Devices currently signed into your account
          </p>
        </div>
        <Button
          variant="danger"
          size="sm"
          className="self-start"
          loading={loggingOut}
          onClick={handleLogoutAll}
        >
          Sign out all
        </Button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="flex justify-center py-16">
            <Spinner size="lg" className="text-brand-600" />
          </div>
        ) : sessions.length === 0 ? (
          <EmptyState
            icon={Monitor}
            message="No active sessions found."
          />
        ) : (
          <ul className="divide-y divide-gray-50">
            {sessions.map(session => (
              <li key={session.id}
                  className="flex items-start gap-4 px-5 py-4">
                {/* Device icon */}
                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center
                                justify-center shrink-0 mt-0.5">
                  {isMobile(session.deviceInfo)
                    ? <Smartphone size={18} className="text-gray-500" />
                    : <Monitor size={18} className="text-gray-500" />}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {session.deviceInfo?.slice(0, 60) ?? 'Unknown device'}
                    </p>
                    {session.current && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5
                                       rounded-full bg-emerald-100 text-emerald-700
                                       text-[11px] font-semibold shrink-0">
                        <Shield size={10} />
                        This device
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500">
                    IP {session.ipAddress} ·{' '}
                    Last active {formatRelative(session.lastUsedAt)}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Signed in {formatDateTime(session.createdAt)}
                  </p>
                </div>

                {/* Revoke */}
                {!session.current && (
                  <button
                    onClick={() => handleRevoke(session.id)}
                    disabled={revoking === session.id}
                    className="p-2 rounded-lg text-gray-400 hover:text-red-600
                               hover:bg-red-50 transition-colors disabled:opacity-50
                               shrink-0"
                    title="Revoke session"
                  >
                    {revoking === session.id
                      ? <Spinner size="sm" className="text-red-500" />
                      : <Trash2 size={16} />}
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}