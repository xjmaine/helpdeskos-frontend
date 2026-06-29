import { Link } from 'react-router-dom';
import {
  Mail, Phone, MapPin, Briefcase,
  Building2, Shield, Edit, Key, Monitor,
} from 'lucide-react';
import { useAuthStore } from '@/global/store/authStore';
import { Badge } from '@/global/components/Badge';
import { Button } from '@/global/components/Button';
import { AvatarUpload } from '../components/AvatarUpload';
import { ProfileCompletionBanner } from '../components/ProfileCompletionBanner';
import { ROUTES } from '@/global/constants/routes';
import { ROLE_LABELS } from '@/global/constants/roles';
import { formatDate } from '@/global/utils/dateUtils';

interface InfoRowProps {
  icon: React.ReactNode;
  label: string;
  value: string | null | undefined;
}

function InfoRow({ icon, label, value }: InfoRowProps) {
  return (
    <div className="flex items-start gap-3 py-3 border-b border-gray-50 last:border-0">
      <div className="text-gray-400 mt-0.5 shrink-0">{icon}</div>
      <div className="min-w-0">
        <p className="text-xs text-gray-400 font-medium uppercase
                      tracking-wider mb-0.5">{label}</p>
        <p className="text-sm text-gray-900 font-medium">
          {value ?? <span className="text-gray-400 font-normal">Not set</span>}
        </p>
      </div>
    </div>
  );
}

export function ProfilePage() {
  const user = useAuthStore(s => s.user);
  if (!user) return null;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage your account information
        </p>
      </div>

      <ProfileCompletionBanner completion={user.profileCompletion} />

      {/* Profile card */}
      <div className="bg-white rounded-2xl border border-gray-100
                      shadow-sm overflow-hidden">
        {/* Banner */}
        <div className="h-24 bg-gradient-to-r from-brand-600 to-violet-600" />

        <div className="px-6 pb-6">
          {/* Avatar row */}
          <div className="flex items-end justify-between -mt-12 mb-6">
            <AvatarUpload
              avatarUrl={user.avatarUrl}
              fullName={user.fullName}
              size="lg"
              editable
            />
            <Link to={ROUTES.EDIT_PROFILE}>
              <Button variant="secondary" size="sm">
                <Edit size={14} />
                Edit profile
              </Button>
            </Link>
          </div>

          {/* Name + role */}
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900">{user.fullName}</h2>
            <div className="flex items-center gap-2 mt-1.5">
              <Badge className="bg-brand-100 text-brand-700 ring-brand-600/20">
                <Shield size={11} />
                {ROLE_LABELS[user.role]}
              </Badge>
              <Badge className="bg-emerald-100 text-emerald-700 ring-emerald-600/20">
                Active
              </Badge>
            </div>
          </div>

          {/* Info grid */}
          <div className="divide-y divide-gray-50">
            <InfoRow icon={<Mail size={16} />}  label="Email"       value={user.email} />
            <InfoRow icon={<Phone size={16} />} label="Phone"       value={user.phoneNumber} />
            <InfoRow icon={<Briefcase size={16} />} label="Job Title" value={user.jobTitle} />
            <InfoRow icon={<Building2 size={16} />} label="Department" value={user.department} />
            <InfoRow icon={<MapPin size={16} />}   label="Location"   value={user.location} />
          </div>
        </div>
      </div>

      {/* Account actions */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Account</h3>
        <div className="flex flex-col gap-3">
          <Link to={ROUTES.CHANGE_PASSWORD}>
            <Button variant="secondary" fullWidth>
              <Key size={15} />
              Change password
            </Button>
          </Link>
          <Link to={ROUTES.SESSIONS}>
            <Button variant="secondary" fullWidth>
              <Monitor size={15} />
              Manage active sessions
            </Button>
          </Link>
        </div>
      </div>

      {/* Meta */}
      <p className="text-xs text-gray-400 text-center">
        Member since {formatDate(user.createdAt)}
      </p>
    </div>
  );
}