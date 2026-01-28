import { create } from 'zustand';

interface UIState {
  sidebarOpen: boolean;
  selectedNodeId: string | null;
  zoomLevel: number;
  gridVisible: boolean;
  
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  setSelectedNodeId: (id: string | null) => void;
  setZoomLevel: (level: number) => void;
  setGridVisible: (visible: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  selectedNodeId: null,
  zoomLevel: 1,
  gridVisible: true,
  
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSelectedNodeId: (id) => set({ selectedNodeId: id }),
  setZoomLevel: (level) => set({ zoomLevel: level }),
  setGridVisible: (visible) => set({ gridVisible: visible }),
}));
