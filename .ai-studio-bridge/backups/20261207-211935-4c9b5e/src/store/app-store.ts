import { create } from 'zustand';
import { Project, Task, Milestone, Activity } from '../types';

export interface Feature {
  id: string;
  projectId: string;
  name: string;
  status: "proposed" | "planned" | "in_development" | "completed" | "rejected";
}

export interface Note {
  id: string;
  projectId: string;
  title: string;
  content: string;
}

export interface Resource {
  id: string;
  projectId: string;
  title: string;
  url: string;
  type: "github" | "website" | "documentation" | "design" | "other";
}

interface AppState {
  projects: Project[];
  tasks: Task[];
  milestones: Milestone[];
  features: Feature[];
  notes: Note[];
  resources: Resource[];
  activities: Activity[];
  
  // Setters
  setProjects: (projects: Project[]) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  // Helpers
  getProjectTasks: (projectId: string) => Task[];
}

export const useAppStore = create<AppState>((set, get) => ({
  projects: [],
  tasks: [],
  milestones: [],
  features: [],
  notes: [],
  resources: [],
  activities: [],
  
  setProjects: (projects) => set({ projects }),
  updateProject: (id, updates) => set((state) => ({
    projects: state.projects.map(p => p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p)
  })),
  getProjectTasks: (projectId) => get().tasks.filter(t => t.projectId === projectId),
}));
