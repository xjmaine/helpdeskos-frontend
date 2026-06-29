import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Lock } from 'lucide-react';
import { Input } from '@/global/components/Input';
import { Button } from '@/global/components/Button';
import { toast } from '@/global/components/Toast';
import { ROUTES } from '@/global/constants/routes';
import { PasswordStrengthMeter } from '@/auth/components/PasswordStrengthMeter';
import { changePassword } from '@/auth/api/authApi';
import { clearAccessToken } from '@/global/utils/tokenUtils';
import { useAuthStore } from '@/global/store/authStore';

const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

const schema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required.'),
    newPassword:     z.string()
      .regex(PASSWORD_REGEX,
        'Must contain uppercase, lowercase, number and special character.'),
    confirmPassword: z.string(),
  })
  .refine(d => d.newPassword === d.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  })
  .refine(d => d.newPassword !== d.currentPassword, {
    message: 'New password must differ from current password.',
    path: ['newPassword'],
  });

type FormValues = z.infer<typeof schema>;

export function ChangePasswordPage() {
  const navigate  = useNavigate();
  const clearUser = useAuthStore(s => s.clearUser);

  const { register, handleSubmit, watch,
          formState: { errors, isSubmitting } } =
    useForm<FormValues>({ resolver: zodResolver(schema) });

  const watchedPw = watch('newPassword', '');

  const onSubmit = async (values: FormValues) => {
    try {
      await changePassword({
        currentPassword: values.currentPassword,
        newPassword:     values.newPassword,
        confirmPassword: values.confirmPassword,
      });
      toast.success('Password changed. Please sign in again.');
      clearAccessToken();
      clearUser();
      navigate(ROUTES.LOGIN);
    } catch (err: unknown) {
      const message = (err as { response?: { data?: { message?: string } } })
        ?.response?.data?.message ?? 'Failed to change password.';
      toast.error(message);
    }
  };

  return (
    <div className="max-w-md mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Change Password</h1>
        <p className="text-sm text-gray-500 mt-1">
          You'll be signed out on all devices after changing your password.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <Input
            label="Current password"
            type="password"
            placeholder="••••••••"
            leftIcon={Lock}
            required
            error={errors.currentPassword?.message}
            {...register('currentPassword')}
          />

          <div>
            <Input
              label="New password"
              type="password"
              placeholder="••••••••"
              leftIcon={Lock}
              required
              error={errors.newPassword?.message}
              {...register('newPassword')}
            />
            <PasswordStrengthMeter password={watchedPw} />
          </div>

          <Input
            label="Confirm new password"
            type="password"
            placeholder="••••••••"
            leftIcon={Lock}
            required
            error={errors.confirmPassword?.message}
            {...register('confirmPassword')}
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
            <Button type="submit" fullWidth loading={isSubmitting}>
              Change password
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}