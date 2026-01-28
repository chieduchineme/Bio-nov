import { BaseEntity, Status } from './common';

export type NodeType = 
  | 'upstream' 
  | 'downstream' 
  | 'chromatography' 
  | 'tff' 
  | 'analysis' 
  | 'decision' 
  | 'data-input' 
  | 'data-output';

export interface WorkflowNode {
  id: string;
  type: NodeType;
  name: string;
  position: { x: number; y: number };
  data: Record<string, unknown>;
  inputs: NodePort[];
  outputs: NodePort[];
}

export interface NodePort {
  id: string;
  name: string;
  type: 'flow' | 'data';
  dataType?: string;
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  sourcePort: string;
  targetPort: string;
  animated?: boolean;
}

export interface Workflow extends BaseEntity {
  name: string;
  description: string;
  status: Status;
  version: number;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  variables: WorkflowVariable[];
  tags: string[];
}

export interface WorkflowVariable {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'object';
  defaultValue: unknown;
  description?: string;
}

export interface WorkflowExecution extends BaseEntity {
  workflowId: string;
  status: Status;
  startTime: Date;
  endTime?: Date;
  inputs: Record<string, unknown>;
  outputs?: Record<string, unknown>;
  logs: ExecutionLog[];
  progress: number;
}

export interface ExecutionLog {
  timestamp: Date;
  nodeId: string;
  level: 'info' | 'warning' | 'error';
  message: string;
  data?: Record<string, unknown>;
}
