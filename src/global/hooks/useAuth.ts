import { useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { getMe } from '../../auth/api/authApi';

export const useAuth = () => {
  const { user, isAuthenticated, isInitializing, setUser, clearUser } =
    useAuthStore();

  useEffect(() => {
    const { user, isInitializing } = useAuthStore.getState();
    if (user || !isInitializing) return;
    getMe().then(setUser).catch(clearUser);
  }, []);

  return { user, isAuthenticated, isInitializing };
};