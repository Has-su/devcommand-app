import { create } from 'zustand';
import { Project, Task, Milestone, Phase, Activity, Feature, Idea, Note, DevelopmentSession } from '../types';
import { SyncEngine } from '../services/github/sync-engine';

interface AppState {
  projects: Project[];
  tasks: Task[];
  // ... other entities
  
  // Sync State
  syncStatus: 'synced' | 'unsaved' | 'saving' | 'error' | 'conflict';
  remoteShas: Record<string, string>; // Maps filePath -> sha
  setSyncStatus: (status: AppState['syncStatus']) => void;
  
  // Actions
  performSync: () => Promise<void>;
  markAsUnsaved: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  projects: [],
  tasks: [],
  // ... init empty state
  
  syncStatus: 'synced',
  remoteShas: {},
  setSyncStatus: (syncStatus) => set({ syncStatus }),
  
  markAsUnsaved: () => set({ syncStatus: 'unsaved' }),

  performSync: async () => {
    set({ syncStatus: 'saving' });
    const state = get();
    
    try {
      // Example: Syncing projects.json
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
