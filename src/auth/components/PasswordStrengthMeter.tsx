import { useMemo } from 'react';

interface Props {
  password: string;
}

interface StrengthResult {
  score: number;
  label: string;
  color: string;
  checks: { label: string; passed: boolean }[];
}

function evaluate(password: string): StrengthResult {
  const checks = [
    { label: 'At least 8 characters',       passed: password.length >= 8 },
    { label: 'Uppercase letter',             passed: /[A-Z]/.test(password) },
    { label: 'Lowercase letter',             passed: /[a-z]/.test(password) },
    { label: 'Number',                       passed: /\d/.test(password) },
    { label: 'Special character (@$!%*?&)', passed: /[@$!%*?&]/.test(password) },
  ];

  const score = checks.filter(c => c.passed).length;

  const meta: Record<number, { label: string; color: string }> = {
    0: { label: '',         color: 'bg-gray-200' },
    1: { label: 'Weak',     color: 'bg-red-500'  },
    2: { label: 'Fair',     color: 'bg-orange-400' },
    3: { label: 'Good',     color: 'bg-amber-400'  },
    4: { label: 'Strong',   color: 'bg-emerald-500' },
    5: { label: 'Very Strong', color: 'bg-emerald-600' },
  };

  return { score, ...meta[score], checks };
}

export function PasswordStrengthMeter({ password }: Props) {
  const result = useMemo(() => evaluate(password), [password]);

  if (!password) return null;

  return (
    <div className="mt-2 space-y-2">
      {/* Bar */}
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map(i => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-all duration-300
              ${i <= result.score ? result.color : 'bg-gray-200'}`}
          />
        ))}
      </div>

      {/* Label */}
      {result.label && (
        <p className="text-xs font-medium text-gray-500">
          Strength:{' '}
          <span className={
            result.score <= 2 ? 'text-red-600'
            : result.score === 3 ? 'text-amber-600'
            : 'text-emerald-600'
          }>
            {result.label}
          </span>
        </p>
      )}

      {/* Checklist */}
      <ul className="space-y-1">
        {result.checks.map(c => (
          <li key={c.label}
              className="flex items-center gap-2 text-xs text-gray-500">
            <span className={c.passed ? 'text-emerald-500' : 'text-gray-300'}>
              {c.passed ? '✓' : '○'}
            </span>
            <span className={c.passed ? 'text-gray-700' : ''}>
              {c.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}