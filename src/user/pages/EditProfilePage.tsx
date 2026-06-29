import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { User, Phone, MapPin, Briefcase, Building2 } from 'lucide-react';
import { Input } from '@/global/components/Input';
import { Select } from '@/global/components/Select';
import { Button } from '@/global/components/Button';
import { toast } from '@/global/components/Toast';
import { useAuthStore } from '@/global/store/authStore';
import { ROUTES } from '@/global/constants/routes';
import { updateProfile } from '../api/userApi';
import type { Department } from '@/global/types';

const DEPARTMENTS: { value: string; label: string }[] = [
  { value: 'IT',             label: 'IT' },
  { value: 'FINANCE',        label: 'Finance' },
  { value: 'HR',             label: 'HR' },
  { value: 'OPERATIONS',     label: 'Operations' },
  { value: 'ADMINISTRATION', label: 'Administration' },
  { value: 'PROCUREMENT',    label: 'Procurement' },
  { value: 'LEGAL',          label: 'Legal' },
  { value: 'OTHER',          label: 'Other' },
];

const schema = z.object({
  firstName:   z.string().min(2, 'At least 2 characters.'),
  lastName:    z.string().min(2, 'At least 2 characters.'),
  phoneNumber: z.string().regex(/^\+?[1-9]\d{6,14}$/, 'Invalid phone number.')
                         .optional().or(z.literal('')),
  jobTitle:    z.string().max(100).optional(),
  department:  z.string().optional(),
  location:    z.string().max(100).optional(),
});

type FormValues = z.infer<typeof schema>;

export function EditProfilePage() {
  const navigate       = useNavigate();
  const user           = useAuthStore(s => s.user);
  const updateStoreProfile = useAuthStore(s => s.updateProfile);

  const { register, handleSubmit, reset,
          formState: { errors, isSubmitting, isDirty } } =
    useForm<FormValues>({ resolver: zodResolver(schema) });

  useEffect(() => {
    if (user) {
      reset({
        firstName:   user.firstName,
        lastName:    user.lastName,
        phoneNumber: user.phoneNumber ?? '',
        jobTitle:    user.jobTitle ?? '',
        department:  user.department ?? '',
        location:    user.location ?? '',
      });
    }
  }, [user, reset]);

  const onSubmit = async (values: FormValues) => {
    try {
      const updated = await updateProfile({
        firstName:   values.firstName.trim(),
        lastName:    values.lastName.trim(),
        phoneNumber: values.phoneNumber?.trim() || undefined,
        jobTitle:    values.jobTitle?.trim() || undefined,
        department:  (values.department as Department) || undefined,
        location:    values.location?.trim() || undefined,
      });
      updateStoreProfile({
        firstName:         updated.firstName,
        lastName:          updated.lastName,
        fullName:          updated.fullName,
        phoneNumber:       updated.phoneNumber,
        jobTitle:          updated.jobTitle,
        department:        updated.department,
        location:          updated.location,
        profileCompletion: updated.profileCompletion,
        profileComplete:   updated.profileComplete,
      });
      toast.success('Profile updated successfully.');
      navigate(ROUTES.PROFILE);
    } catch {
      toast.error('Failed to update profile. Please try again.');
    }
  };

  if (!user) return null;

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Edit Profile</h1>
        <p className="text-sm text-gray-500 mt-1">
          Update your personal information
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="First name"
              leftIcon={User}
              required
              error={errors.firstName?.message}
              {...register('firstName')}
            />
            <Input
              label="Last name"
              required
              error={errors.lastName?.message}
              {...register('lastName')}
            />
          </div>

          <Input
            label="Phone number"
            placeholder="+233244123456"
            leftIcon={Phone}
            hint="International format e.g. +233244123456"
            error={errors.phoneNumber?.message}
            {...register('phoneNumber')}
          />

          <Input
            label="Job title"
            placeholder="Network Engineer"
            leftIcon={Briefcase}
            error={errors.jobTitle?.message}
            {...register('jobTitle')}
          />

          <Select
            label="Department"
            options={DEPARTMENTS}
            placeholder="Select department"
            error={errors.department?.message}
            {...register('department')}
          />

          <Input
            label="Location / Branch"
            placeholder="Accra Metro"
            leftIcon={MapPin}
            error={errors.location?.message}
            {...register('location')}
          />

          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="secondary"
              fullWidth
              onClick={() => navigate(ROUTES.PROFILE)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              fullWidth
              loading={isSubmitting}
              disabled={!isDirty}
            >
              Save changes
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}