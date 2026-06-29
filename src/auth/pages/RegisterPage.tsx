import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Lock, User, Building2 } from 'lucide-react';
import { Input } from '@/global/components/Input';
import { Select } from '@/global/components/Select';
import { Button } from '@/global/components/Button';
import { toast } from '@/global/components/Toast';
import { ROUTES } from '@/global/constants/routes';
import { PasswordStrengthMeter } from '../components/PasswordStrengthMeter';
import { register as registerUser } from '../api/authApi';
import type { Department } from '@/global/types';

const DEPARTMENTS: { value: Department; label: string }[] = [
  { value: 'IT',             label: 'IT' },
  { value: 'FINANCE',        label: 'Finance' },
  { value: 'HR',             label: 'HR' },
  { value: 'OPERATIONS',     label: 'Operations' },
  { value: 'ADMINISTRATION', label: 'Administration' },
  { value: 'PROCUREMENT',    label: 'Procurement' },
  { value: 'LEGAL',          label: 'Legal' },
  { value: 'OTHER',          label: 'Other' },
];

const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

const schema = z
  .object({
    firstName:  z.string().min(2, 'First name must be at least 2 characters.'),
    lastName:   z.string().min(2, 'Last name must be at least 2 characters.'),
    email:      z.string().email('Enter a valid email address.'),
    department: z.string().min(1, 'Please select a department.'),
    password:   z
      .string()
      .regex(PASSWORD_REGEX,
        'Must contain uppercase, lowercase, number and special character.'),
    confirm:    z.string(),
  })
  .refine(d => d.password === d.confirm, {
    message: 'Passwords do not match.',
    path: ['confirm'],
  });

type FormValues = z.infer<typeof schema>;

export function RegisterPage() {
  const navigate = useNavigate();
  const [pw, setPw] = useState('');

  const { register, handleSubmit, watch,
          formState: { errors, isSubmitting } } =
    useForm<FormValues>({ resolver: zodResolver(schema) });

  const watchedPw = watch('password', '');

  const onSubmit = async (values: FormValues) => {
    try {
      await registerUser({
        firstName:  values.firstName.trim(),
        lastName:   values.lastName.trim(),
        email:      values.email.toLowerCase().trim(),
        department: values.department as Department,
        password:   values.password,
      });
      toast.success('Account created! Please check your email to verify.');
      navigate(ROUTES.LOGIN);
    } catch (err: unknown) {
      const message = (err as { response?: { data?: { message?: string } } })
        ?.response?.data?.message ?? 'Registration failed. Please try again.';
      toast.error(message);
    }
  };

  return (
    <>
      <h2 className="text-2xl font-bold text-gray-900 mb-1">Create account</h2>
      <p className="text-sm text-gray-500 mb-8">
        Join your organisation's helpdesk
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="First name"
            placeholder="Kwame"
            leftIcon={User}
            required
            error={errors.firstName?.message}
            {...register('firstName')}
          />
          <Input
            label="Last name"
            placeholder="Mensah"
            required
            error={errors.lastName?.message}
            {...register('lastName')}
          />
        </div>

        <Input
          label="Email address"
          type="email"
          placeholder="you@example.com"
          leftIcon={Mail}
          required
          error={errors.email?.message}
          {...register('email')}
        />

        <Select
          label="Department"
          options={DEPARTMENTS}
          placeholder="Select department"
          required
          error={errors.department?.message}
          {...register('department')}
        />

        <div>
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            leftIcon={Lock}
            required
            error={errors.password?.message}
            {...register('password', {
              onChange: e => setPw(e.target.value),
            })}
          />
          <PasswordStrengthMeter password={watchedPw} />
        </div>

        <Input
          label="Confirm password"
          type="password"
          placeholder="••••••••"
          leftIcon={Lock}
          required
          error={errors.confirm?.message}
          {...register('confirm')}
        />

        <Button type="submit" fullWidth loading={isSubmitting} className="mt-2">
          Create account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-500">
        Already have an account?{' '}
        <Link to={ROUTES.LOGIN}
              className="text-brand-600 hover:text-brand-700 font-semibold">
          Sign in
        </Link>
      </p>
    </>
  );
}