import { create } from 'zustand';
import type { UserProfile } from '../types';
import { clearAccessToken } from '../utils/tokenUtils';

interface AuthState {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isInitializing: boolean;
  setUser: (user: UserProfile) => void;
  clearUser: () => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user:            null,
  isAuthenticated: false,
  isInitializing:  true,

  setUser: (user) =>
    set({ user, isAuthenticated: true, isInitializing: false }),

  clearUser: () => {
    clearAccessToken();
    set({ user: null, isAuthenticated: false, isInitializing: false });
  },

  updateProfile: (updates) =>
    set((state) => ({
      user: state.user ? { ...state.user, ...updates } : null,
    })),
}));