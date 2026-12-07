import { create } from 'zustand';
import { Project } from '../types';

interface AppState {
  projects: Project[];
  setProjects: (projects: Project[]) => void;
  syncStatus: 'synced' | 'unsaved' | 'saving' | 'error';
  setSyncStatus: (status: AppState['syncStatus']) => void;
}

export const useAppStore = create<AppState>((set) => ({
  projects: [],
  setProjects: (projects) => set({ projects }),
  syncStatus: 'synced',
  setSyncStatus: (syncStatus) => set({ syncStatus }),
}));
