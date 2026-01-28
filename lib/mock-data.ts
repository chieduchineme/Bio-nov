import type { User } from '@/types/user';
import type { Workflow } from '@/types/workflow';
import type { Model } from '@/types/modeling';
import type { Experiment } from '@/types/experiment';
import type { BioprocessRun } from '@/types/bioprocess';

export const mockUser: User = {
  id: '1',
  email: 'scientist@bioprocess.com',
  name: 'Dr. Sarah Chen',
  role: 'scientist',
  department: 'Process Development',
  avatar: undefined,
  permissions: [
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
  createdAt: new Date('2024-01-01'),
  updatedAt: new Date('2024-01-01'),
};

export const mockWorkflows: Workflow[] = [
  {
    id: 'wf-1',
    name: 'CHO Cell Culture to Purification',
    description: 'End-to-end workflow from cell culture through downstream purification',
    status: 'completed',
    version: 3,
    nodes: [],
    edges: [],
    variables: [],
    tags: ['CHO', 'upstream', 'downstream'],
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-02-20'),
  },
  {
    id: 'wf-2',
    name: 'Chromatography Optimization',
    description: 'Multi-step chromatography process optimization',
    status: 'running',
    version: 1,
    nodes: [],
    edges: [],
    variables: [],
    tags: ['chromatography', 'optimization'],
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-02-22'),
  },
  {
    id: 'wf-3',
    name: 'TFF Process Development',
    description: 'Tangential flow filtration parameter screening',
    status: 'idle',
    version: 2,
    nodes: [],
    edges: [],
    variables: [],
    tags: ['TFF', 'filtration'],
    createdAt: new Date('2024-02-10'),
    updatedAt: new Date('2024-02-18'),
  },
];

export const mockModels: Model[] = [
  {
    id: 'model-1',
    name: 'CHO Growth Kinetics Model',
    description: 'Mechanistic model for CHO cell growth and metabolism',
    type: 'mechanistic',
    version: '2.1',
    status: 'completed',
    equations: [],
    parameters: [],
    inputs: [],
    outputs: [],
    validationMetrics: { r2: 0.94, rmse: 0.12, mae: 0.08, mape: 5.2 },
    tags: ['CHO', 'kinetics'],
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-02-15'),
  },
  {
    id: 'model-2',
    name: 'Hybrid Protein Expression Model',
    description: 'Hybrid mechanistic-ML model for protein production',
    type: 'hybrid',
    version: '1.0',
    status: 'running',
    equations: [],
    parameters: [],
    inputs: [],
    outputs: [],
    tags: ['hybrid', 'protein'],
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-02-22'),
  },
];

export const mockExperiments: Experiment[] = [
  {
    id: 'exp-1',
    name: 'Media Optimization DOE',
    description: 'Design of experiments for media composition',
    type: 'doe',
    status: 'completed',
    objective: 'Maximize viable cell density and protein titer',
    startDate: new Date('2024-01-20'),
    endDate: new Date('2024-02-10'),
    runs: [],
    tags: ['DOE', 'media'],
    createdAt: new Date('2024-01-18'),
    updatedAt: new Date('2024-02-10'),
  },
  {
    id: 'exp-2',
    name: 'Temperature Screening Study',
    description: 'Screening optimal temperature for protein expression',
    type: 'screening',
    status: 'running',
    objective: 'Identify optimal temperature range',
    startDate: new Date('2024-02-15'),
    runs: [],
    tags: ['screening', 'temperature'],
    createdAt: new Date('2024-02-12'),
    updatedAt: new Date('2024-02-22'),
  },
];

export const mockBioprocessRuns: BioprocessRun[] = [
  {
    id: 'run-1',
    name: 'Batch CHO-001',
    batchId: 'CHO-2024-001',
    stage: 'downstream',
    status: 'running',
    cellLine: 'CHO',
    startDate: new Date('2024-02-20'),
    targetProtein: 'mAb-X',
    currentYield: 3.2,
    targetYield: 4.5,
    parameters: {
      temperature: 37,
      pH: 7.0,
      dissolvedOxygen: 40,
      agitationSpeed: 120,
    },
    metrics: {
      viability: 95.2,
      viableCellDensity: 8.5e6,
      totalCellDensity: 9.0e6,
      proteinConcentration: 3.2,
      impurityLevel: 2.1,
      yield: 71,
      purity: 98.5,
    },
    createdAt: new Date('2024-02-20'),
    updatedAt: new Date('2024-02-22'),
  },
  {
    id: 'run-2',
    name: 'Batch CHO-002',
    batchId: 'CHO-2024-002',
    stage: 'upstream',
    status: 'completed',
    cellLine: 'CHO',
    startDate: new Date('2024-02-15'),
    endDate: new Date('2024-02-20'),
    targetProtein: 'mAb-Y',
    currentYield: 4.1,
    targetYield: 4.0,
    parameters: {
      temperature: 36.5,
      pH: 7.2,
      dissolvedOxygen: 45,
      agitationSpeed: 110,
    },
    metrics: {
      viability: 96.8,
      viableCellDensity: 9.2e6,
      totalCellDensity: 9.5e6,
      proteinConcentration: 4.1,
      impurityLevel: 1.8,
      yield: 102,
      purity: 99.2,
    },
    createdAt: new Date('2024-02-15'),
    updatedAt: new Date('2024-02-20'),
  },
];

export interface DashboardKPIs {
  activeProcesses: number;
  activeProcessesChange: number;
  averageYield: number;
  averageYieldChange: number;
  successRate: number;
  successRateChange: number;
  totalBatches: number;
  totalBatchesChange: number;
}

export const mockDashboardKPIs: DashboardKPIs = {
  activeProcesses: 8,
  activeProcessesChange: 12.5,
  averageYield: 86.5,
  averageYieldChange: 5.2,
  successRate: 94.2,
  successRateChange: 2.1,
  totalBatches: 42,
  totalBatchesChange: 8.0,
};
