import { create } from 'zustand';
import { Project, Task, Milestone, Activity } from '../types';

interface AppState {
  projects: Project[];
  tasks: Task[];
  milestones: Milestone[];
  activities: Activity[];
  setProjects: (projects: Project[]) => void;
  setTasks: (tasks: Task[]) => void;
  setMilestones: (milestones: Milestone[]) => void;
  setActivities: (activities: Activity[]) => void;
  seedData: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  projects: [],
  tasks: [],
  milestones: [],
  activities: [],
  setProjects: (projects) => set({ projects }),
  setTasks: (tasks) => set({ tasks }),
  setMilestones: (milestones) => set({ milestones }),
  setActivities: (activities) => set({ activities }),
  seedData: () => set({
    projects: [
      { id: '1', name: 'DevCommand', slug: 'devcommand', description: 'Personal SaaS Center', category: 'Productivity', status: 'in_progress', priority: 'critical', progress: 45, currentPhase: 'Frontend', currentFocus: 'Dashboard Implementation', nextAction: 'Connect GitHub API', updatedAt: new Date().toISOString() },
      { id: '2', name: 'Portfolio', slug: 'portfolio', description: 'Personal Portfolio', category: 'Web', status: 'planning', priority: 'medium', progress: 10, updatedAt: new Date().toISOString() }
    ],
    tasks: [
      { id: 't1', projectId: '1', title: 'Implement Dashboard', status: 'in_progress', priority: 'high', dueDate: new Date().toISOString(), createdAt: new Date().toISOString() },
      { id: 't2', projectId: '1', title: 'Setup GitHub Auth', status: 'todo', priority: 'critical', dueDate: new Date(Date.now() - 86400000).toISOString(), createdAt: new Date().toISOString() }
    ],
    milestones: [
      { id: 'm1', projectId: '1', title: 'MVP Launch', dueDate: new Date(Date.now() + 86400000 * 7).toISOString(), status: 'upcoming' }
    ],
    activities: [
      { id: 'a1', type: 'project', message: 'Started development on DevCommand', timestamp: new Date().toISOString() }
    ]
  })
}));
