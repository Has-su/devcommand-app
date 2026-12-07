import { create } from 'zustand';
import { Project, Task, Milestone, Activity } from '../types';

interface AppState {
  projects: Project[];
  tasks: Task[];
  milestones: Milestone[];
  activities: Activity[];
  setProjects: (projects: Project[]) => void;
  addProject: (project: Project) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  seedData: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  projects: [],
  tasks: [],
  milestones: [],
  activities: [],
  setProjects: (projects) => set({ projects }),
  addProject: (project) => set((state) => ({ projects: [...state.projects, project] })),
  updateProject: (id, updates) => set((state) => ({
    projects: state.projects.map(p => p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p)
  })),
  deleteProject: (id) => set((state) => ({
    projects: state.projects.filter(p => p.id !== id),
    tasks: state.tasks.filter(t => t.projectId !== id)
  })),
  seedData: () => set({
    projects: [
      { id: '1', name: 'DevCommand', slug: 'devcommand', description: 'Personal SaaS Center', category: 'Productivity', status: 'in_progress', priority: 'critical', progress: 45, updatedAt: new Date().toISOString() },
      { id: '2', name: 'Portfolio', slug: 'portfolio', description: 'Personal Portfolio', category: 'Web', status: 'planning', priority: 'medium', progress: 10, updatedAt: new Date().toISOString() }
    ],
    tasks: [], milestones: [], activities: []
  })
}));
