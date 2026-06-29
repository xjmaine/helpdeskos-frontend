import { useRef, useState } from 'react';
import { Camera, Loader } from 'lucide-react';
import { getInitials } from '@/global/utils/formatUtils';
import { toast } from '@/global/components/Toast';
import { uploadAvatar } from '../api/userApi';
import { useAuthStore } from '@/global/store/authStore';

interface Props {
  avatarUrl:  string | null;
  fullName:   string;
  size?:      'md' | 'lg';
  editable?:  boolean;
}

const SIZES = {
  md: { outer: 'w-16 h-16', text: 'text-lg', icon: 14 },
  lg: { outer: 'w-24 h-24', text: 'text-2xl', icon: 18 },
};

export function AvatarUpload({
  avatarUrl, fullName, size = 'lg', editable = true,
}: Props) {
  const inputRef    = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const updateProfile   = useAuthStore(s => s.updateProfile);
  const sz = SIZES[size];

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type)) {
      toast.error('Only JPEG, PNG and WebP images are allowed.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image must be under 5 MB.');
      return;
    }

    setBusy(true);
    try {
      const url = await uploadAvatar(file);
      updateProfile({ avatarUrl: url });
      toast.success('Profile photo updated.');
    } catch {
      toast.error('Failed to upload photo. Please try again.');
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div className="relative inline-block">
      <div className={`${sz.outer} rounded-full bg-brand-100 flex items-center
                       justify-center overflow-hidden ring-4 ring-white shadow-md`}>
        {avatarUrl ? (
          <img src={avatarUrl} alt={fullName}
               className="w-full h-full object-cover" />
        ) : (
          <span className={`${sz.text} font-bold text-brand-700`}>
            {getInitials(fullName)}
          </span>
        )}
      </div>

      {editable && (
        <>
          <button
            onClick={() => inputRef.current?.click()}
            disabled={busy}
            className="absolute bottom-0 right-0 w-8 h-8 rounded-full
                       bg-brand-600 text-white flex items-center justify-center
                       shadow-md hover:bg-brand-700 transition-colors
                       disabled:opacity-60"
          >
            {busy
              ? <Loader size={sz.icon} className="animate-spin" />
              : <Camera size={sz.icon} />}
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={handleFile}
          />
        </>
      )}
    </div>
  );
}