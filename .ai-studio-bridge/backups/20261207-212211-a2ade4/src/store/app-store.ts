import { create } from 'zustand';
import { Project, Task, Milestone, Phase, Activity } from '../types';

interface AppState {
  projects: Project[];
  tasks: Task[];
  milestones: Milestone[];
  phases: Phase[];
  
  // Roadmap Actions
  addMilestone: (m: Milestone) => void;
  updateMilestone: (id: string, updates: Partial<Milestone>) => void;
  deleteMilestone: (id: string) => void;
  
  // Existing state management (abbreviated for brevity)
  setProjects: (projects: Project[]) => void;
  setMilestones: (milestones: Milestone[]) => void;
  setPhases: (phases: Phase[]) => void;
}

export const useAppStore = create<AppState>((set) => ({
  projects: [],
  tasks: [],
  milestones: [],
  phases: [],
  
  setProjects: (projects) => set({ projects }),
  setMilestones: (milestones) => set({ milestones }),
  setPhases: (phases) => set({ phases }),
  
  addMilestone: (m) => set(state => ({ milestones: [...state.milestones, m] })),
  updateMilestone: (id, updates) => set(state => ({
    milestones: state.milestones.map(m => m.id === id ? { ...m, ...updates } : m)
  })),
  deleteMilestone: (id) => set(state => ({
    milestones: state.milestones.filter(m => m.id !== id)
  }))
}));
