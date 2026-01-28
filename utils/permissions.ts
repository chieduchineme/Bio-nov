import type { Permission, User, UserRole } from '@/types/user';

const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  admin: [
    'workflows:view',
    'workflows:create',
    'workflows:edit',
    'workflows:delete',
    'models:view',
    'models:create',
    'models:edit',
    'models:run',
    'experiments:view',
    'experiments:create',
    'experiments:edit',
    'admin:users',
    'admin:settings',
  ],
  scientist: [
    'workflows:view',
    'workflows:create',
    'workflows:edit',
    'models:view',
    'models:create',
    'models:edit',
    'models:run',
    'experiments:view',
    'experiments:create',
    'experiments:edit',
  ],
  engineer: [
    'workflows:view',
    'workflows:create',
    'workflows:edit',
    'models:view',
    'models:run',
    'experiments:view',
    'experiments:create',
  ],
  viewer: [
    'workflows:view',
    'models:view',
    'experiments:view',
  ],
};

export function hasPermission(user: User | null, permission: Permission): boolean {
  if (!user) return false;
  return user.permissions.includes(permission);
}

export function hasAnyPermission(user: User | null, permissions: Permission[]): boolean {
  if (!user) return false;
  return permissions.some(p => user.permissions.includes(p));
}

export function hasAllPermissions(user: User | null, permissions: Permission[]): boolean {
  if (!user) return false;
  return permissions.every(p => user.permissions.includes(p));
}

export function getRolePermissions(role: UserRole): Permission[] {
  return ROLE_PERMISSIONS[role] || [];
}

export function canAccessRoute(user: User | null, route: string): boolean {
  if (!user) return false;
  
  if (route.startsWith('/workflows')) {
    return hasPermission(user, 'workflows:view');
  }
  if (route.startsWith('/models')) {
    return hasPermission(user, 'models:view');
  }
  if (route.startsWith('/experiments')) {
    return hasPermission(user, 'experiments:view');
  }
  if (route.startsWith('/dashboard')) {
    return true; // All authenticated users can view dashboard
  }
  
  return true;
}
