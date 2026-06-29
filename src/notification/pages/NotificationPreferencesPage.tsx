import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/global/components/Button';
import { Spinner } from '@/global/components/Spinner';
import { toast } from '@/global/components/Toast';
import { ROUTES } from '@/global/constants/routes';
import { getPreferences, updatePreferences } from '../api/notificationApi';
import type { NotificationPreference } from '@/global/types';

interface ToggleRowProps {
  label: string;
  hint?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

function ToggleRow({ label, hint, checked, onChange }: ToggleRowProps) {
  return (
    <div className="flex items-center justify-between py-4 border-b
                    border-gray-50 last:border-0">
      <div>
        <p className="text-sm font-medium text-gray-900">{label}</p>
        {hint && <p className="text-xs text-gray-500 mt-0.5">{hint}</p>}
      </div>
      <button
        onClick={() => onChange(!checked)}
        className={`relative w-11 h-6 rounded-full transition-colors duration-200
          ${checked ? 'bg-brand-600' : 'bg-gray-200'}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full
                     shadow-sm transition-transform duration-200
                     ${checked ? 'translate-x-5' : 'translate-x-0'}`}
        />
      </button>
    </div>
  );
}

export function NotificationPreferencesPage() {
  const navigate = useNavigate();
  const [prefs, setPrefs]     = useState<NotificationPreference | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving]   = useState(false);

  useEffect(() => {
    getPreferences()
      .then(setPrefs)
      .catch(() => toast.error('Failed to load preferences.'))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    if (!prefs) return;
    setSaving(true);
    try {
      const updated = await updatePreferences({
        emailEnabled: prefs.emailEnabled,
        pushEnabled:  prefs.pushEnabled,
      });
      setPrefs(updated);
      toast.success('Preferences saved.');
    } catch {
      toast.error('Failed to save preferences.');
    } finally {
      setSaving(false);
    }
  };

  if (loading || !prefs) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" className="text-brand-600" />
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Notification Preferences
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Choose how you'd like to be notified
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <ToggleRow
          label="Email notifications"
          hint="Receive updates via email"
          checked={prefs.emailEnabled}
          onChange={v => setPrefs({ ...prefs, emailEnabled: v })}
        />
        <ToggleRow
          label="Push notifications"
          hint="Real-time in-app notifications"
          checked={prefs.pushEnabled}
          onChange={v => setPrefs({ ...prefs, pushEnabled: v })}
        />
      </div>

      <div className="flex gap-3">
        <Button variant="secondary" fullWidth onClick={() => navigate(ROUTES.NOTIFICATIONS)}>
          Back
        </Button>
        <Button fullWidth loading={saving} onClick={handleSave}>
          Save preferences
        </Button>
      </div>
    </div>
  );
}