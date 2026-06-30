/**
 * Access token is managed entirely via httpOnly cookie by the backend.
 * No in-memory token storage needed.
 */

export const getAccessToken = (): string | null => null;

export const setAccessToken = (_token: string, _expiresIn?: number): void => {};

export const isTokenExpired = (): boolean => false;

export const clearAccessToken = (): void => {};
