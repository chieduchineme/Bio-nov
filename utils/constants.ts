export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '/api';
export const WS_BASE_URL = process.env.NEXT_PUBLIC_WS_BASE_URL || 'ws://localhost:3000';

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  USER_PREFERENCES: 'user_preferences',
  THEME: 'theme',
} as const;

export const QUERY_KEYS = {
  USER: 'user',
  WORKFLOWS: 'workflows',
  WORKFLOW: 'workflow',
  MODELS: 'models',
  MODEL: 'model',
  EXPERIMENTS: 'experiments',
  EXPERIMENT: 'experiment',
  BIOPROCESS_RUNS: 'bioprocess_runs',
  BIOPROCESS_RUN: 'bioprocess_run',
  DASHBOARD_KPIS: 'dashboard_kpis',
} as const;

export const ROUTES = {
  HOME: '/',
  DASHBOARD: '/dashboard',
  WORKFLOWS: '/workflows',
  WORKFLOW_DETAIL: (id: string) => `/workflows/${id}`,
  MODELS: '/models',
  MODEL_DETAIL: (id: string) => `/models/${id}`,
  EXPERIMENTS: '/experiments',
  EXPERIMENT_DETAIL: (id: string) => `/experiments/${id}`,
  LOGIN: '/login',
} as const;

export const COLORS = {
  STATUS: {
    idle: '#6B7280',
    running: '#3B82F6',
    completed: '#10B981',
    failed: '#EF4444',
    paused: '#F59E0B',
  },
  PROCESS_STAGE: {
    upstream: '#8B5CF6',
    downstream: '#06B6D4',
    purification: '#10B981',
    formulation: '#F59E0B',
  },
} as const;

export const CELL_LINES = ['CHO', 'HEK293', 'E.coli', 'Yeast', 'Hybridoma'] as const;
export const CHROMATOGRAPHY_TYPES = ['affinity', 'ion-exchange', 'size-exclusion', 'hydrophobic'] as const;
export const MODEL_TYPES = ['mechanistic', 'hybrid', 'data-driven', 'statistical'] as const;
export const EXPERIMENT_TYPES = ['doe', 'screening', 'optimization', 'validation'] as const;
