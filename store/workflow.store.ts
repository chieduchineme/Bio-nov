import { create } from 'zustand';
import type { WorkflowEdge, WorkflowNode } from '@/types/workflow';

interface WorkflowState {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  selectedNodes: string[];
  clipboard: WorkflowNode[];
  isDirty: boolean;
  
  addNode: (node: WorkflowNode) => void;
  updateNode: (id: string, data: Partial<WorkflowNode>) => void;
  deleteNode: (id: string) => void;
  
  addEdge: (edge: WorkflowEdge) => void;
  deleteEdge: (id: string) => void;
  
  setNodes: (nodes: WorkflowNode[]) => void;
  setEdges: (edges: WorkflowEdge[]) => void;
  
  selectNode: (id: string, multi?: boolean) => void;
  clearSelection: () => void;
  
  copyNodes: () => void;
  pasteNodes: () => void;
  
  markDirty: () => void;
  markClean: () => void;
  clear: () => void;
}

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNodes: [],
  clipboard: [],
  isDirty: false,
  
  addNode: (node) => set((state) => ({
    nodes: [...state.nodes, node],
    isDirty: true,
  })),
  
  updateNode: (id, data) => set((state) => ({
    nodes: state.nodes.map(node => 
      node.id === id ? { ...node, ...data } : node
    ),
    isDirty: true,
  })),
  
  deleteNode: (id) => set((state) => ({
    nodes: state.nodes.filter(node => node.id !== id),
    edges: state.edges.filter(edge => edge.source !== id && edge.target !== id),
    selectedNodes: state.selectedNodes.filter(nid => nid !== id),
    isDirty: true,
  })),
  
  addEdge: (edge) => set((state) => ({
    edges: [...state.edges, edge],
    isDirty: true,
  })),
  
  deleteEdge: (id) => set((state) => ({
    edges: state.edges.filter(edge => edge.id !== id),
    isDirty: true,
  })),
  
  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),
  
  selectNode: (id, multi = false) => set((state) => {
    if (multi) {
      const isSelected = state.selectedNodes.includes(id);
      return {
        selectedNodes: isSelected
          ? state.selectedNodes.filter(nid => nid !== id)
          : [...state.selectedNodes, id],
      };
    }
    return { selectedNodes: [id] };
  }),
  
  clearSelection: () => set({ selectedNodes: [] }),
  
  copyNodes: () => {
    const state = get();
    const nodesToCopy = state.nodes.filter(node => 
      state.selectedNodes.includes(node.id)
    );
    set({ clipboard: nodesToCopy });
  },
  
  pasteNodes: () => {
    const state = get();
    const newNodes = state.clipboard.map(node => ({
      ...node,
      id: `${node.id}_copy_${Date.now()}`,
      position: {
        x: node.position.x + 50,
        y: node.position.y + 50,
      },
    }));
    set({
      nodes: [...state.nodes, ...newNodes],
      isDirty: true,
    });
  },
  
  markDirty: () => set({ isDirty: true }),
  markClean: () => set({ isDirty: false }),
  clear: () => set({
    nodes: [],
    edges: [],
    selectedNodes: [],
    clipboard: [],
    isDirty: false,
  }),
}));
