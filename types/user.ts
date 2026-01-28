import { BaseEntity } from './common';

export type UserRole = 'admin' | 'scientist' | 'engineer' | 'viewer';

export interface User extends BaseEntity {
  email: string;
  name: string;
  role: UserRole;
  department?: string;
  avatar?: string;
  permissions: Permission[];
}

export type Permission =
  | 'workflows:view'
  | 'workflows:create'
  | 'workflows:edit'
  | 'workflows:delete'
  | 'models:view'
  | 'models:create'
  | 'models:edit'
  | 'models:run'
  | 'experiments:view'
  | 'experiments:create'
  | 'experiments:edit'
  | 'admin:users'
  | 'admin:settings';

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: User;
  token: string;
}
