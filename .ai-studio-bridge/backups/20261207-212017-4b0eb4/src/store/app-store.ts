import { create } from 'zustand';
import { Project, Task, Milestone, Activity } from '../types';

interface AppState {
  projects: Project[];
  tasks: Task[];
  milestones: Milestone[];
  activities: Activity[];
  
  // Tasks CRUD
  addTask: (task: Task) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  duplicateTask: (id: string) => void;
  
  // Existing state management
  setProjects: (projects: Project[]) => void;
  setTasks: (tasks: Task[]) => void;
}

export const useAppStore = create<AppState>((set) => ({
  projects: [],
  tasks: [],
  milestones: [],
  activities: [],

  setProjects: (projects) => set({ projects }),
  setTasks: (tasks) => set({ tasks }),
  
  addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] })),
  
  updateTask: (id, updates) => set((state) => ({
    tasks: state.tasks.map(t => t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t)
  })),
  
  deleteTask: (id) => set((state) => ({
    tasks: state.tasks.filter(t => t.id !== id && t.parentTaskId !== id)
  })),
  
  duplicateTask: (id) => set((state) => {
    const task = state.tasks.find(t => t.id === id);
    if (!task) return state;
    const newTask = { ...task, id: crypto.randomUUID(), title: `${task.title} (Copy)`, createdAt: new Date().toISOString() };
    return { tasks: [...state.tasks, newTask] };
  })
}));
