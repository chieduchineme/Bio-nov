'use client';

import type { Permission } from '@/types/user';
import { hasPermission, hasAnyPermission, hasAllPermissions } from '@/utils/permissions';
import { useAuth } from './useAuth';

export function usePermissions() {
  const { user } = useAuth();

  const can = (permission: Permission): boolean => {
    return hasPermission(user, permission);
  };

  const canAny = (permissions: Permission[]): boolean => {
    return hasAnyPermission(user, permissions);
  };

  const canAll = (permissions: Permission[]): boolean => {
    return hasAllPermissions(user, permissions);
  };

  return {
    can,
    canAny,
    canAll,
    user,
  };
}
