import { apiClient, setStoredTokens, clearStoredTokens } from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import type { User } from '@/types';

export const authService = {
  async login(email: string, password?: string): Promise<User> {
    const res = await apiClient.post(API_ENDPOINTS.auth.login, {
      login: email,
      password: password || 'Password123!',
    });

    const { user, tokens } = res.data;
    if (tokens?.accessToken) {
      setStoredTokens(tokens.accessToken, tokens.refreshToken);
    }

    if (typeof window !== 'undefined') {
      localStorage.setItem('demo_user', JSON.stringify(user));
    }

    return user;
  },

  async register(data: { name: string; email: string; phone: string; password: string; role?: string }): Promise<User> {
    const res = await apiClient.post(API_ENDPOINTS.auth.register, data);
    const { user, tokens } = res.data;

    if (tokens?.accessToken) {
      setStoredTokens(tokens.accessToken, tokens.refreshToken);
    }

    if (typeof window !== 'undefined') {
      localStorage.setItem('demo_user', JSON.stringify(user));
    }

    return user;
  },

  async me(): Promise<User> {
    const res = await apiClient.get(API_ENDPOINTS.auth.me);
    const user = res.data?.user || res.data;
    if (typeof window !== 'undefined') {
      localStorage.setItem('demo_user', JSON.stringify(user));
    }
    return user;
  },

  async logout(): Promise<void> {
    try {
      await apiClient.post(API_ENDPOINTS.auth.logout);
    } catch {
      // Invalidate tokens even if network fails
    } finally {
      clearStoredTokens();
    }
  },

  getCurrentUser(): User | null {
    if (typeof window === 'undefined') return null;
    const stored = localStorage.getItem('demo_user');
    if (!stored) return null;
    try {
      return JSON.parse(stored) as User;
    } catch {
      return null;
    }
  },
};
