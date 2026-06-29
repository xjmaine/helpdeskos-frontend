import { lazy } from 'react';

export function lazyImport<
  T extends Record<string, unknown>,
  K extends keyof T,
>(factory: () => Promise<T>, name: K) {
  return lazy(() => factory().then((m) => ({ default: m[name] as any })));
}
