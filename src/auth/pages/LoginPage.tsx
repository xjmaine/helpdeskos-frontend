import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { Input } from '@/global/components/Input';
import { Button } from '@/global/components/Button';
import { toast } from '@/global/components/Toast';
import { useAuthStore } from '@/global/store/authStore';
import { setAccessToken, clearAccessToken } from '@/global/utils/tokenUtils';
import { ROUTES } from '@/global/constants/routes';
import { login } from '../api/authApi';
import { getMe } from '../api/authApi';

const schema = z.object({
  email:    z.string().email('Enter a valid email address.'),
  password: z.string().min(1, 'Password is required.'),
});

type FormValues = z.infer<typeof schema>;

export function LoginPage() {
  const navigate  = useNavigate();
  const location  = useLocation();
  const setUser   = useAuthStore(s => s.setUser);
  const [showPw, setShowPw] = useState(false);

  const from = (location.state as { from?: Location })?.from?.pathname
    ?? ROUTES.DASHBOARD;

  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    try {
      const data = await login(values);
      setAccessToken(data.accessToken, data.expiresIn);
      const profile = await getMe();
      setUser(profile);
      navigate(from, { replace: true });
    } catch (err: unknown) {
      clearAccessToken();
      const message = (err as { response?: { data?: { message?: string } } })
        ?.response?.data?.message ?? 'Invalid credentials.';
      toast.error(message);
    }
  };

  return (
    <>
      <h2 className="text-2xl font-bold text-gray-900 mb-1">Welcome back</h2>
      <p className="text-sm text-gray-500 mb-8">
        Sign in to your HelpdeskOS account
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <Input
          label="Email address"
          type="email"
          placeholder="you@example.com"
          leftIcon={Mail}
          required
          error={errors.email?.message}
          {...register('email')}
        />

        <Input
          label="Password"
          type={showPw ? 'text' : 'password'}
          placeholder="••••••••"
          leftIcon={Lock}
          rightIcon={showPw ? EyeOff : Eye}
          required
          error={errors.password?.message}
          {...register('password')}
          onClickCapture={() => {}}
        />

        <button
          type="button"
          onClick={() => setShowPw(p => !p)}
          className="text-xs text-gray-500 hover:text-gray-700 -mt-3"
        >
          {showPw ? 'Hide' : 'Show'} password
        </button>

        <div className="flex items-center justify-end">
          <Link
            to={ROUTES.FORGOT_PASSWORD}
            className="text-sm text-brand-600 hover:text-brand-700 font-medium"
          >
            Forgot password?
          </Link>
        </div>

        <Button type="submit" fullWidth loading={isSubmitting}>
          Sign in
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-500">
        Don't have an account?{' '}
        <Link to={ROUTES.REGISTER}
              className="text-brand-600 hover:text-brand-700 font-semibold">
          Create one
        </Link>
      </p>
    </>
  );
}