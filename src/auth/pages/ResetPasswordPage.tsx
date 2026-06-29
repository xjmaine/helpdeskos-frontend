import { useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Lock } from 'lucide-react';
import { Input } from '@/global/components/Input';
import { Button } from '@/global/components/Button';
import { toast } from '@/global/components/Toast';
import { ROUTES } from '@/global/constants/routes';
import { PasswordStrengthMeter } from '../components/PasswordStrengthMeter';
import { resetPassword } from '../api/authApi';

const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

const schema = z
  .object({
    newPassword: z
      .string()
      .regex(PASSWORD_REGEX,
        'Must contain uppercase, lowercase, number and special character.'),
    confirmPassword: z.string(),
  })
  .refine(d => d.newPassword === d.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  });

type FormValues = z.infer<typeof schema>;

export function ResetPasswordPage() {
  const [params]   = useSearchParams();
  const navigate   = useNavigate();
  const token      = params.get('token') ?? '';

  const { register, handleSubmit, watch,
          formState: { errors, isSubmitting } } =
    useForm<FormValues>({ resolver: zodResolver(schema) });

  const watchedPw = watch('newPassword', '');

  const onSubmit = async (values: FormValues) => {
    if (!token) { toast.error('Invalid reset link.'); return; }

    try {
      await resetPassword({ token, ...values });
      toast.success('Password reset successfully. Please sign in.');
      navigate(ROUTES.LOGIN);
    } catch (err: unknown) {
      const message = (err as { response?: { data?: { message?: string } } })
        ?.response?.data?.message ?? 'Reset failed. The link may have expired.';
      toast.error(message);
    }
  };

  return (
    <>
      <h2 className="text-2xl font-bold text-gray-900 mb-1">
        Reset your password
      </h2>
      <p className="text-sm text-gray-500 mb-8">
        Choose a strong new password for your account.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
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

        <Button type="submit" fullWidth loading={isSubmitting}>
          Reset password
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-500">
        <Link to={ROUTES.LOGIN}
              className="text-brand-600 hover:text-brand-700 font-semibold">
          Back to sign in
        </Link>
      </p>
    </>
  );
}