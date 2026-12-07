import { create } from 'zustand';
import { Project, Task, Milestone, Phase, Activity, Feature, Idea, Note, Resource, DevelopmentSession } from '../types';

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
  
  // Setters for Data Import
  setData: (data: any) => void;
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

  resetData: () => set({
    projects: [], tasks: [], milestones: [], phases: [], features: [],
    notes: [], resources: [], ideas: [], sessions: [], activities: []
  })
}));
