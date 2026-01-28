'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { LoginCredentials, User } from '@/types/user';
import { authService } from '@/services/auth.service';
import { QUERY_KEYS } from '@/utils/constants';

/**
 * Central authentication hook.
 * Exposes auth state and actions to the app.
 */
export function useAuth() {
  const queryClient = useQueryClient();

  /**
   * useQuery:
   * Reads the current authenticated user.
   * This represents global session state.
   */
  const userQuery = useQuery<User | null>({
    queryKey: [QUERY_KEYS.USER],
    queryFn: () => authService.getCurrentUser(),

    // Only fetch if a token exists
    enabled: !!authService.getStoredToken(),

  });

  /**
   * Login mutation:
   * Executes a side effect and updates cache on success.
   */
  const loginMutation = useMutation({
    mutationFn: (credentials: LoginCredentials) =>
      authService.login(credentials),

    onSuccess: (data) => {
      // Store user in cache so entire app updates
      queryClient.setQueryData(
        [QUERY_KEYS.USER],
        data.user
      );
    },
  });

  /**
   * Logout mutation:
   * Clears session state and cached server data.
   */
  const logoutMutation = useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      queryClient.setQueryData([QUERY_KEYS.USER], null);
      queryClient.clear(); // Reset all server state
    },
  });

  /**
   * Derived state:
   * Authentication is inferred, not stored separately.
   */
  return {
    user: userQuery.data ?? null,
    isAuthenticated: !!userQuery.data,
    isLoading: userQuery.isLoading,

    login: loginMutation.mutateAsync,
    logout: logoutMutation.mutateAsync,

    isLoggingIn: loginMutation.isPending,
  };
}
