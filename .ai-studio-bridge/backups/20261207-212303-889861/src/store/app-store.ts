import { create } from 'zustand';
import { Project, Task, Milestone, Phase, Activity, Feature } from '../types';

interface AppState {
  projects: Project[];
  tasks: Task[];
  milestones: Milestone[];
  phases: Phase[];
  features: Feature[];
  
  // Feature Actions
  addFeature: (f: Feature) => void;
  updateFeature: (id: string, updates: Partial<Feature>) => void;
  deleteFeature: (id: string) => void;
  
  // Existing state management
  setProjects: (projects: Project[]) => void;
  setTasks: (tasks: Task[]) => void;
  setFeatures: (features: Feature[]) => void;
}

export const useAppStore = create<AppState>((set) => ({
  projects: [],
  tasks: [],
  milestones: [],
  phases: [],
  features: [],
  
  setProjects: (projects) => set({ projects }),
  setTasks: (tasks) => set({ tasks }),
  setFeatures: (features) => set({ features }),
  
  addFeature: (f) => set(state => ({ features: [...state.features, f] })),
  updateFeature: (id, updates) => set(state => ({
    features: state.features.map(f => f.id === id ? { ...f, ...updates, updatedAt: new Date().toISOString() } : f)
  })),
  deleteFeature: (id) => set(state => ({
    features: state.features.filter(f => f.id !== id)
  }))
}));
