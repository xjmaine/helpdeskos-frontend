let accessToken: string | null = null;
let expiresAt: number | null = null;

export const getAccessToken = (): string | null => accessToken;

export const setAccessToken = (token: string, expiresIn?: number): void => {
  accessToken = token;
  expiresAt = expiresIn ? Date.now() + expiresIn * 1000 : null;
};

export const isTokenExpired = (): boolean => {
  if (!expiresAt) return false;
  return Date.now() >= expiresAt - 30000;
};

export const clearAccessToken = (): void => {
  accessToken = null;
  expiresAt = null;
};
