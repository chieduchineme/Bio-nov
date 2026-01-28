export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
  timestamp: string;
}

export interface ApiRequestConfig {
  headers?: Record<string, string>;
  params?: Record<string, string | number | boolean>;
  timeout?: number;
  retries?: number;
}

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface WebSocketMessage<T = unknown> {
  type: string;
  payload: T;
  timestamp: string;
  id: string;
}

export interface RealtimeUpdate {
  entityType: 'workflow' | 'model' | 'experiment' | 'bioprocess';
  entityId: string;
  action: 'created' | 'updated' | 'deleted' | 'status-changed';
  data: Record<string, unknown>;
}
