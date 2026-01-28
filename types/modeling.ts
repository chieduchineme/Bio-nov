import { BaseEntity, Status } from './common';

export type ModelType = 'mechanistic' | 'hybrid' | 'data-driven' | 'statistical';

export interface Model extends BaseEntity {
  name: string;
  description: string;
  type: ModelType;
  version: string;
  status: Status;
  equations: ModelEquation[];
  parameters: ModelParameter[];
  inputs: ModelInput[];
  outputs: ModelOutput[];
  validationMetrics?: ValidationMetrics;
  tags: string[];
}

export interface ModelEquation {
  id: string;
  name: string;
  expression: string;
  description?: string;
}

export interface ModelParameter {
  name: string;
  value: number;
  unit: string;
  min?: number;
  max?: number;
  description?: string;
  fitted?: boolean;
}

export interface ModelInput {
  name: string;
  type: 'continuous' | 'discrete' | 'categorical';
  unit?: string;
  defaultValue?: number | string;
  required: boolean;
}

export interface ModelOutput {
  name: string;
  unit: string;
  description?: string;
}

export interface ValidationMetrics {
  r2: number;
  rmse: number;
  mae: number;
  mape: number;
}

export interface Simulation extends BaseEntity {
  modelId: string;
  name: string;
  status: Status;
  inputs: Record<string, number | string>;
  results?: SimulationResults;
  startTime: Date;
  endTime?: Date;
  duration?: number;
}

export interface SimulationResults {
  outputs: Record<string, number[]>;
  timepoints: number[];
  metadata: {
    solverUsed: string;
    iterations: number;
    convergence: boolean;
  };
}
