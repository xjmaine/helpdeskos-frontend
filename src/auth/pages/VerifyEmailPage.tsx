import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle, XCircle, Loader } from 'lucide-react';
import { Button } from '@/global/components/Button';
import { ROUTES } from '@/global/constants/routes';
import { verifyEmail, resendVerification } from '../api/authApi';
import { toast } from '@/global/components/Toast';

type State = 'verifying' | 'success' | 'error';

export function VerifyEmailPage() {
  const [params]  = useSearchParams();
  const [state, setState] = useState<State>('verifying');
  const [resending, setResending] = useState(false);
  const token = params.get('token');

  useEffect(() => {
    if (!token) { setState('error'); return; }
    verifyEmail(token)
      .then(() => setState('success'))
      .catch(() => setState('error'));
  }, [token]);

  const handleResend = async () => {
    const email = prompt('Enter your registered email address:');
    if (!email) return;
    setResending(true);
    try {
      await resendVerification(email);
      toast.success('Verification email resent. Please check your inbox.');
    } catch {
      toast.error('Failed to resend verification email.');
    } finally {
      setResending(false);
    }
  };

  if (state === 'verifying') {
    return (
      <div className="flex flex-col items-center py-6">
        <Loader size={44} className="text-brand-600 animate-spin mb-4" />
        <p className="text-gray-600">Verifying your email…</p>
      </div>
    );
  }

  if (state === 'success') {
    return (
      <div className="flex flex-col items-center text-center py-4">
        <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center
                        justify-center mb-4">
          <CheckCircle size={32} className="text-emerald-600" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">
          Email verified!
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          Your account is now active. You can sign in.
        </p>
        <Link to={ROUTES.LOGIN}>
          <Button>Go to sign in</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center text-center py-4">
      <div className="w-16 h-16 rounded-full bg-red-100 flex items-center
                      justify-center mb-4">
        <XCircle size={32} className="text-red-600" />
      </div>
      <h2 className="text-xl font-bold text-gray-900 mb-2">
        Verification failed
      </h2>
      <p className="text-sm text-gray-500 mb-6">
        This link is invalid or has expired.
      </p>
      <div className="flex flex-col gap-3 w-full">
        <Button onClick={handleResend} loading={resending} variant="secondary">
          Resend verification email
        </Button>
        <Link to={ROUTES.LOGIN}>
          <Button variant="ghost" fullWidth>Back to sign in</Button>
        </Link>
      </div>
    </div>
  );
}