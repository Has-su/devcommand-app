import { create } from 'zustand';
import { Project, Task, Milestone, Phase, Activity, Feature, Idea, Note, DevelopmentSession } from '../types';
import { SyncEngine } from '../services/github/sync-engine';

interface AppState {
  projects: Project[];
  tasks: Task[];
  // ... state
  syncStatus: 'synced' | 'unsaved' | 'saving' | 'error' | 'conflict';
  remoteShas: Record<string, string>;
  setSyncStatus: (status: AppState['syncStatus']) => void;
  performSync: () => Promise<void>;
  // ... actions
}

export const useAppStore = create<AppState>((set, get) => ({
  projects: [],
  tasks: [],
  // ... init state
  syncStatus: 'synced',
  remoteShas: {},
  
  setSyncStatus: (syncStatus) => set({ syncStatus }),
  
  performSync: async () => {
    set({ syncStatus: 'saving' });
    const state = get();
    try {
      // Example of syncing one critical file
      const newSha = await SyncEngine.safeWrite('/projects.json', state.projects, state.remoteShas['/projects.json']);
      set(prev => ({
        syncStatus: 'synced',
        remoteShas: { ...prev.remoteShas, '/projects.json': newSha }
      }));
    } catch (err: any) {
      if (err.type === 'CONFLICT') {
        set({ syncStatus: 'conflict' });
      } else {
        set({ syncStatus: 'error' });
      }
    }
  }
}));
