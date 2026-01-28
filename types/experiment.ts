import { BaseEntity, Status } from './common';
import { ProcessParameters, ProcessMetrics } from './bioprocess';

export type ExperimentType = 'doe' | 'screening' | 'optimization' | 'validation';

export interface Experiment extends BaseEntity {
  name: string;
  description: string;
  type: ExperimentType;
  status: Status;
  hypothesis?: string;
  objective: string;
  startDate: Date;
  endDate?: Date;
  runs: ExperimentRun[];
  design?: ExperimentDesign;
  analysis?: ExperimentAnalysis;
  tags: string[];
}

export interface ExperimentRun {
  id: string;
  runNumber: number;
  parameters: ProcessParameters;
  metrics: ProcessMetrics;
  observations: string;
  status: Status;
  startTime: Date;
  endTime?: Date;
}

export interface ExperimentDesign {
  method: 'full-factorial' | 'fractional-factorial' | 'central-composite' | 'box-behnken' | 'plackett-burman';
  factors: Factor[];
  responses: Response[];
  numberOfRuns: number;
  numberOfReplicates: number;
  randomized: boolean;
}

export interface Factor {
  name: string;
  unit: string;
  lowLevel: number;
  highLevel: number;
  centerPoint?: number;
}

export interface Response {
  name: string;
  unit: string;
  target?: number;
  minimize?: boolean;
}

export interface ExperimentAnalysis {
  anova?: ANOVAResult;
  regressionModel?: RegressionModel;
  contourPlots?: ContourPlot[];
  optimalConditions?: Record<string, number>;
}

export interface ANOVAResult {
  factors: ANOVAFactor[];
  residuals: number[];
  rSquared: number;
  adjustedRSquared: number;
}

export interface ANOVAFactor {
  name: string;
  sumOfSquares: number;
  degreesOfFreedom: number;
  meanSquare: number;
  fValue: number;
  pValue: number;
  significant: boolean;
}

export interface RegressionModel {
  coefficients: Record<string, number>;
  equation: string;
  predictions: number[];
  residuals: number[];
}

export interface ContourPlot {
  xAxis: string;
  yAxis: string;
  response: string;
  data: number[][];
}
