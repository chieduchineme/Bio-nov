import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '@/types/user';

interface SessionState {
  user: User | null;
  lastActivity: Date | null;
  preferences: UserPreferences;
  
  setUser: (user: User | null) => void;
  updateLastActivity: () => void;
  setPreferences: (preferences: Partial<UserPreferences>) => void;
  clear: () => void;
}

interface UserPreferences {
  theme: 'light' | 'dark' | 'system';
  compactMode: boolean;
  notifications: boolean;
  autoSave: boolean;
}

const defaultPreferences: UserPreferences = {
  theme: 'system',
  compactMode: false,
  notifications: true,
  autoSave: true,
};

export const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      user: null,
      lastActivity: null,
      preferences: defaultPreferences,
      
      setUser: (user) => set({ user }),
      updateLastActivity: () => set({ lastActivity: new Date() }),
      setPreferences: (preferences) => 
        set((state) => ({ 
          preferences: { ...state.preferences, ...preferences } 
        })),
      clear: () => set({ 
        user: null, 
        lastActivity: null, 
        preferences: defaultPreferences 
      }),
    }),
    {
      name: 'session-storage',
    }
  )
);
