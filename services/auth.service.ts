import type { ApiResponse } from '@/types/common';
import type { LoginCredentials, LoginResponse, User } from '@/types/user';
import { STORAGE_KEYS } from '@/utils/constants';
import { httpClient } from './httpClient';

export const authService = {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    const response = await httpClient.post<ApiResponse<LoginResponse>>('/auth/login', credentials);
    
    if (response.success && response.data) {
      localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, response.data.token);
      return response.data;
    }
    
    throw new Error('Login failed');
  },

  async logout(): Promise<void> {
    localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
    await httpClient.post('/auth/logout', {});
  },

  async getCurrentUser(): Promise<User> {
    const response = await httpClient.get<ApiResponse<User>>('/auth/me');
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error('Failed to get current user');
  },

  async refreshToken(): Promise<string> {
    const response = await httpClient.post<ApiResponse<{ token: string }>>('/auth/refresh', {});
    
    if (response.success && response.data) {
      localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, response.data.token);
      return response.data.token;
    }
    
    throw new Error('Failed to refresh token');
  },

  getStoredToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  },
};
