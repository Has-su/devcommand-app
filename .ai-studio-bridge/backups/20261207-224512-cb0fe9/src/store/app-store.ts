import { create } from 'zustand';
import { Project, Task, Milestone, Phase, Activity, Feature, Idea, Note, Resource, DevelopmentSession } from '../types';
import { WorkspaceData } from '../schemas/workspace.schema';

interface AppState {
  projects: Project[]; tasks: Task[]; milestones: Milestone[]; phases: Phase[];
  features: Feature[]; notes: Note[]; resources: Resource[]; ideas: Idea[];
  sessions: DevelopmentSession[]; activities: Activity[];
  isLoaded: boolean;
  syncStatus: 'synced' | 'unsaved' | 'saving' | 'error' | 'conflict';
  remoteShas: Record<string, string>;

  setIsLoaded: (l: boolean) => void;
  setSyncStatus: (s: AppState['syncStatus']) => void;
  setData: (d: WorkspaceData) => void;
  resetData: () => Promise<void>;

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
  updateMilestone: (id: string, updates: Partial<Milestone>) => void;
  updateFeature: (id: string, updates: Partial<Feature>) => void;
  updateIdea: (id: string, updates: Partial<Idea>) => void;
  convertIdeaToProject: (id: string) => string;
  
  syncToGitHub: () => Promise<void>;
}

export const useAppStore = create<AppState>((set, get) => ({
  projects: [], tasks: [], milestones: [], phases: [], features: [],
  notes: [], resources: [], ideas: [], sessions: [], activities: [],
  isLoaded: false, syncStatus: 'synced', remoteShas: {},

  setIsLoaded: (l) => set({ isLoaded: l }),
  setSyncStatus: (s) => set({ syncStatus: s }),
  setData: (d) => set({ ...d }),
  resetData: async () => set({ projects: [], tasks: [], milestones: [], phases: [], features: [], notes: [], resources: [], ideas: [], sessions: [], activities: [] }),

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
  updateMilestone: (id, updates) => set(s => ({ milestones: s.milestones.map(m => m.id === id ? { ...m, ...updates } : m) })),
  updateFeature: (id, updates) => set(s => ({ features: s.features.map(f => f.id === id ? { ...f, ...updates } : f) })),
  updateIdea: (id, updates) => set(s => ({ ideas: s.ideas.map(i => i.id === id ? { ...i, ...updates } : i) })),

  convertIdeaToProject: (ideaId) => {
    const s = get();
    const idea = s.ideas.find(i => i.id === ideaId);
    if (!idea) return '';
    const newId = crypto.randomUUID();
    set({ projects: [...s.projects, { id: newId, name: idea.title, slug: 'new', description: idea.description, category: idea.category, status: 'planning', priority: idea.priority, progress: 0, updatedAt: new Date().toISOString(), createdAt: new Date().toISOString() }], ideas: s.ideas.map(i => i.id === ideaId ? { ...i, status: 'converted' } : i) });
    return newId;
  },
  
  syncToGitHub: async () => {} 
}));
