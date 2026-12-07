import { create } from 'zustand';
import { 
  Project, Task, Milestone, Phase, Activity, Feature, Idea, Note, Resource, DevelopmentSession 
} from '../types';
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
  syncStatus: 'synced' | 'unsaved' | 'saving' | 'error' | 'conflict';
  remoteShas: Record<string, string>;

  // Actions
  setIsLoaded: (loaded: boolean) => void;
  setSyncStatus: (status: AppState['syncStatus']) => void;
  setData: (data: WorkspaceData) => void;
  resetData: () => Promise<void>;
  
  // CRUD Actions
  addProject: (p: Project) => void;
  addTask: (t: Task) => void;
  addMilestone: (m: Milestone) => void;
  addFeature: (f: Feature) => void;
  addNote: (n: Note) => void;
  addIdea: (i: Idea) => void;
  addSession: (s: DevelopmentSession) => void;
  
  deleteProject: (id: string) => void;
  deleteTask: (id: string) => void;
  deleteMilestone: (id: string) => void;
  deleteFeature: (id: string) => void;
  deleteNote: (id: string) => void;
  deleteSession: (id: string) => void;
  
  updateTask: (id: string, updates: Partial<Task>) => void;
  convertIdeaToProject: (ideaId: string) => string;
  syncToGitHub: () => Promise<void>;
}

export const useAppStore = create<AppState>((set, get) => ({
  projects: [], tasks: [], milestones: [], phases: [], features: [],
  notes: [], resources: [], ideas: [], sessions: [], activities: [],
  isLoaded: false, syncStatus: 'synced', remoteShas: {},

  setIsLoaded: (loaded) => set({ isLoaded: loaded }),
  setSyncStatus: (status) => set({ syncStatus: status }),
  
  setData: (data) => set({
    projects: data.projects, tasks: data.tasks, milestones: data.milestones,
    phases: data.phases, features: data.features, notes: data.notes,
    resources: data.resources, ideas: data.ideas, sessions: data.sessions,
    activities: data.activities
  }),

  resetData: async () => {
    await IDBStorageService.clearAll();
    set({
      projects: [], tasks: [], milestones: [], phases: [], features: [],
      notes: [], resources: [], ideas: [], sessions: [], activities: []
    });
  },

  addProject: (p) => set(s => ({ projects: [...s.projects, p] })),
  addTask: (t) => set(s => ({ tasks: [...s.tasks, t] })),
  addMilestone: (m) => set(s => ({ milestones: [...s.milestones, m] })),
  addFeature: (f) => set(s => ({ features: [...s.features, f] })),
  addNote: (n) => set(s => ({ notes: [...s.notes, n] })),
  addIdea: (i) => set(s => ({ ideas: [...s.ideas, i] })),
  addSession: (s) => set(st => ({ sessions: [...st.sessions, s] })),

  deleteProject: (id) => set(s => ({ projects: s.projects.filter(p => p.id !== id) })),
  deleteTask: (id) => set(s => ({ tasks: s.tasks.filter(t => t.id !== id) })),
  deleteMilestone: (id) => set(s => ({ milestones: s.milestones.filter(m => m.id !== id) })),
  deleteFeature: (id) => set(s => ({ features: s.features.filter(f => f.id !== id) })),
  deleteNote: (id) => set(s => ({ notes: s.notes.filter(n => n.id !== id) })),
  deleteSession: (id) => set(s => ({ sessions: s.sessions.filter(se => se.id !== id) })),

  updateTask: (id, updates) => set(s => ({ tasks: s.tasks.map(t => t.id === id ? { ...t, ...updates } : t) })),
  
  convertIdeaToProject: (ideaId) => {
    const s = get();
    const idea = s.ideas.find(i => i.id === ideaId);
    if (!idea) return '';
    const newProjectId = crypto.randomUUID();
    const newProject: Project = { 
      id: newProjectId, name: idea.title, slug: 'new', description: idea.description, 
      category: idea.category, status: 'planning', priority: idea.priority, progress: 0, 
      updatedAt: new Date().toISOString(), createdAt: new Date().toISOString()
    };
    set({ projects: [...s.projects, newProject], ideas: s.ideas.map(i => i.id === ideaId ? { ...i, status: 'converted' } : i) });
    return newProjectId;
  },

  syncToGitHub: async () => {} // Placeholder for implementation
}));
