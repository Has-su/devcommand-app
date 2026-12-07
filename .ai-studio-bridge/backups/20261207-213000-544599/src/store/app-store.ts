import { create } from 'zustand';
import { Project, Task, Milestone, Phase, Activity, Feature, Idea, Note, Resource, DevelopmentSession } from '../types';
import { IDBStorageService } from '../services/storage/storage-service';
import { WorkspaceData } from '../schemas/workspace.schema';

interface AppState {
  projects: Project[];
  tasks: Task[];
  milestones: Milestone[];
  phases: Phase[];
  features: Feature[];
  notes: Note[];
  resources: Resource[];
  ideas: Idea[];
  sessions: DevelopmentSession[];
  activities: Activity[];
  
  isLoaded: boolean;
  setIsLoaded: (loaded: boolean) => void;
  setData: (data: WorkspaceData) => void;
  resetData: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  projects: [],
  tasks: [],
  milestones: [],
  phases: [],
  features: [],
  notes: [],
  resources: [],
  ideas: [],
  sessions: [],
  activities: [],
  isLoaded: false,

  setIsLoaded: (loaded) => set({ isLoaded: loaded }),

  setData: (data) => set({
    projects: data.projects || [],
    tasks: data.tasks || [],
    milestones: data.milestones || [],
    phases: data.phases || [],
    features: data.features || [],
    notes: data.notes || [],
    resources: data.resources || [],
    ideas: data.ideas || [],
    sessions: data.sessions || [],
    activities: data.activities || [],
  }),

  resetData: async () => {
    await IDBStorageService.clearAll();
    set({
      projects: [], tasks: [], milestones: [], phases: [], features: [],
      notes: [], resources: [], ideas: [], sessions: [], activities: []
    });
  }
}));

// Auto-save logic: subscribe to store changes
useAppStore.subscribe((state) => {
  if (state.isLoaded) {
    IDBStorageService.saveWorkspace(state);
  }
});
