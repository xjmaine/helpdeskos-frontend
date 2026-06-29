import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, CheckCircle } from 'lucide-react';
import { Input } from '@/global/components/Input';
import { Button } from '@/global/components/Button';
import { toast } from '@/global/components/Toast';
import { ROUTES } from '@/global/constants/routes';
import { forgotPassword } from '../api/authApi';

const schema = z.object({
  email: z.string().email('Enter a valid email address.'),
});

type FormValues = z.infer<typeof schema>;

export function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false);

  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    try {
      await forgotPassword({ email: values.email });
      setSubmitted(true);
    } catch {
      // Always show success to prevent enumeration
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center text-center py-4">
        <div className="w-16 h-16 rounded-full bg-brand-100 flex items-center
                        justify-center mb-4">
          <CheckCircle size={32} className="text-brand-600" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">
          Check your inbox
        </h2>
        <p className="text-sm text-gray-500 mb-6 max-w-xs">
          If that email is registered, you'll receive a reset link shortly.
          Check your spam folder if you don't see it.
        </p>
        <Link to={ROUTES.LOGIN}>
          <Button variant="secondary">Back to sign in</Button>
        </Link>
      </div>
    );
  }

  return (
    <>
      <h2 className="text-2xl font-bold text-gray-900 mb-1">
        Forgot your password?
      </h2>
      <p className="text-sm text-gray-500 mb-8">
        Enter your email and we'll send you a reset link.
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

        <Button type="submit" fullWidth loading={isSubmitting}>
          Send reset link
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-500">
        Remembered it?{' '}
        <Link to={ROUTES.LOGIN}
              className="text-brand-600 hover:text-brand-700 font-semibold">
          Sign in
        </Link>
      </p>
    </>
  );
}