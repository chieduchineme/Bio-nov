export * from '@/types/workflow';

export interface NodeDragEvent {
  nodeId: string;
  position: { x: number; y: number };
}

export interface EdgeConnectEvent {
  sourceId: string;
  targetId: string;
  sourcePort: string;
  targetPort: string;
}

export interface CanvasPosition {
  x: number;
  y: number;
  zoom: number;
}
