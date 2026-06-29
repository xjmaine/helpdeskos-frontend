import { useSearchParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { User, Lock } from 'lucide-react';
import { Input } from '@/global/components/Input';
import { Button } from '@/global/components/Button';
import { toast } from '@/global/components/Toast';
import { ROUTES } from '@/global/constants/routes';
import { PasswordStrengthMeter } from '../components/PasswordStrengthMeter';
import axiosInstance from '@/global/api/axiosInstance';
import { ENDPOINTS } from '@/global/api/endpoints';
import type { AcceptInvitationRequest } from '@/global/types';

const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

const schema = z
  .object({
    firstName:       z.string().min(2, 'First name must be at least 2 characters.'),
    lastName:        z.string().min(2, 'Last name must be at least 2 characters.'),
    password:        z.string().regex(PASSWORD_REGEX,
      'Must contain uppercase, lowercase, number and special character.'),
    confirmPassword: z.string(),
  })
  .refine(d => d.password === d.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  });

type FormValues = z.infer<typeof schema>;

export function AcceptInvitationPage() {
  const [params]  = useSearchParams();
  const navigate  = useNavigate();
  const token     = params.get('token') ?? '';

  const { register, handleSubmit, watch,
          formState: { errors, isSubmitting } } =
    useForm<FormValues>({ resolver: zodResolver(schema) });

  const watchedPw = watch('password', '');

  const onSubmit = async (values: FormValues) => {
    if (!token) { toast.error('Invalid invitation link.'); return; }

    const payload: AcceptInvitationRequest = {
      token,
      firstName:       values.firstName.trim(),
      lastName:        values.lastName.trim(),
      password:        values.password,
      confirmPassword: values.confirmPassword,
    };

    try {
      await axiosInstance.post(ENDPOINTS.USERS.INVITE_ACCEPT, payload);
      toast.success('Account created! Please sign in.');
      navigate(ROUTES.LOGIN);
    } catch (err: unknown) {
      const message = (err as { response?: { data?: { message?: string } } })
        ?.response?.data?.message
        ?? 'Failed to accept invitation. The link may have expired.';
      toast.error(message);
    }
  };

  return (
    <>
      <h2 className="text-2xl font-bold text-gray-900 mb-1">
        Accept invitation
      </h2>
      <p className="text-sm text-gray-500 mb-8">
        Set up your account to get started.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="First name"
            placeholder="Ama"
            leftIcon={User}
            required
            error={errors.firstName?.message}
            {...register('firstName')}
          />
          <Input
            label="Last name"
            placeholder="Asante"
            required
            error={errors.lastName?.message}
            {...register('lastName')}
          />
        </div>

        <div>
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            leftIcon={Lock}
            required
            error={errors.password?.message}
            {...register('password')}
          />
          <PasswordStrengthMeter password={watchedPw} />
        </div>

        <Input
          label="Confirm password"
          type="password"
          placeholder="••••••••"
          leftIcon={Lock}
          required
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />

        <Button type="submit" fullWidth loading={isSubmitting} className="mt-2">
          Create account
        </Button>
      </form>
    </>
  );
}