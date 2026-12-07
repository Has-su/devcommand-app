import { create } from 'zustand';
import { Project, Task, Milestone, Phase, Activity, Feature, Idea, Note, DevelopmentSession } from '../types';

interface AppState {
  projects: Project[];
  tasks: Task[];
  sessions: DevelopmentSession[];
  
  // Session Actions
  addSession: (s: DevelopmentSession) => void;
  updateSession: (id: string, updates: Partial<DevelopmentSession>) => void;
  deleteSession: (id: string) => void;
  
  // Existing state management
  setProjects: (projects: Project[]) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  setSessions: (sessions: DevelopmentSession[]) => void;
}

export const useAppStore = create<AppState>((set) => ({
  projects: [],
  tasks: [],
  milestones: [],
  phases: [],
  features: [],
  ideas: [],
  notes: [],
  sessions: [],
  
  setProjects: (projects) => set({ projects }),
  updateProject: (id, updates) => set(state => ({
    projects: state.projects.map(p => p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p)
  })),
  setSessions: (sessions) => set({ sessions }),
  
  addSession: (s) => set(state => ({ sessions: [...state.sessions, s] })),
  updateSession: (id, updates) => set(state => ({
    sessions: state.sessions.map(s => s.id === id ? { ...s, ...updates } : s)
  })),
  deleteSession: (id) => set(state => ({
    sessions: state.sessions.filter(s => s.id !== id)
  })),
}));
