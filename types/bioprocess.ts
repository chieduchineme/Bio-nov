import { BaseEntity, Status } from './common';

export type ProcessStage = 'upstream' | 'downstream' | 'purification' | 'formulation';
export type CellLine = 'CHO' | 'HEK293' | 'E.coli' | 'Yeast' | 'Hybridoma';

export interface BioprocessRun extends BaseEntity {
  name: string;
  batchId: string;
  stage: ProcessStage;
  status: Status;
  cellLine: CellLine;
  startDate: Date;
  endDate?: Date;
  targetProtein: string;
  currentYield: number;
  targetYield: number;
  parameters: ProcessParameters;
  metrics: ProcessMetrics;
}

export interface ProcessParameters {
  // Upstream parameters
  temperature?: number;
  pH?: number;
  dissolvedOxygen?: number;
  agitationSpeed?: number;
  feedRate?: number;
  glucoseConcentration?: number;
  
  // Downstream parameters
  bufferComposition?: string;
  flowRate?: number;
  columnVolume?: number;
  elutionGradient?: string;
  
  // Chromatography specific
  chromatographyType?: 'affinity' | 'ion-exchange' | 'size-exclusion' | 'hydrophobic';
  resinType?: string;
  loadingCapacity?: number;
  
  // TFF (Tangential Flow Filtration) specific
  tffMembraneType?: string;
  tffPressure?: number;
  tffFlux?: number;
  concentrationFactor?: number;
}

export interface ProcessMetrics {
  viability: number;
  viableCellDensity: number;
  totalCellDensity: number;
  proteinConcentration: number;
  impurityLevel: number;
  yield: number;
  purity: number;
  endotoxinLevel?: number;
  hostCellProtein?: number;
}

export interface ChromatographyRun {
  id: string;
  type: 'affinity' | 'ion-exchange' | 'size-exclusion' | 'hydrophobic';
  columnId: string;
  resinType: string;
  sampleVolume: number;
  flowRate: number;
  pressure: number;
  uvAbsorbance: number[];
  conductivity: number[];
  pH: number[];
  fractions: Fraction[];
  timestamp: Date[];
}

export interface Fraction {
  id: string;
  number: number;
  volume: number;
  concentration: number;
  purity: number;
  selected: boolean;
}

export interface TFFProcess {
  id: string;
  membraneType: string;
  membraneMWCO: number;
  transmembranePressure: number;
  feedFlow: number;
  permeateFlow: number;
  retentateFlow: number;
  volumeConcentrationFactor: number;
  proteinRecovery: number;
}
