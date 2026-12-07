import { create } from 'zustand';
import {
  Project,
  Task,
  Milestone,
  Phase,
  Activity,
  Feature,
  Idea,
  Note,
  Resource,
  DevelopmentSession,
} from '../types';
import { IDBStorageService } from '../services/storage/storage-service';
import { WorkspaceData } from '../schemas/workspace.schema';
import { SyncEngine } from '../services/github/sync-engine';

const SHAS_STORAGE_KEY = 'devcommand_remote_shas';

function loadStoredShas(): Record<string, string> {
  try {
    const raw = localStorage.getItem(SHAS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveStoredShas(shas: Record<string, string>) {
  try {
    localStorage.setItem(SHAS_STORAGE_KEY, JSON.stringify(shas));
  } catch {
    // Ignore storage quota errors
  }
}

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

  setIsLoaded: (loaded: boolean) => void;
  setSyncStatus: (status: AppState['syncStatus']) => void;
  setData: (data: WorkspaceData) => void;
  resetData: () => Promise<void>;

  addProject: (p: Project) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;

  addTask: (t: Task) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;

  addMilestone: (m: Milestone) => void;
  updateMilestone: (id: string, updates: Partial<Milestone>) => void;
  deleteMilestone: (id: string) => void;

  addFeature: (f: Feature) => void;
  updateFeature: (id: string, updates: Partial<Feature>) => void;
  deleteFeature: (id: string) => void;

  addNote: (n: Note) => void;
  updateNote: (id: string, updates: Partial<Note>) => void;
  deleteNote: (id: string) => void;

  addIdea: (i: Idea) => void;
  updateIdea: (id: string, updates: Partial<Idea>) => void;
  convertIdeaToProject: (ideaId: string) => string;

  addSession: (s: DevelopmentSession) => void;
  deleteSession: (id: string) => void;

  performSync: () => Promise<void>;
  forcePushToGitHub: () => Promise<void>;
  pullFromGitHub: () => Promise<void>;
  syncToGitHub: () => Promise<void>;
}

export const useAppStore = create<AppState>((set, get) => ({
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
  syncStatus: 'synced',
  remoteShas: loadStoredShas(),

  setIsLoaded: (loaded) => set({ isLoaded: loaded }),
  setSyncStatus: (status) => set({ syncStatus: status }),

  setData: (data) =>
    set({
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
      syncStatus: 'unsaved',
    });
  },

  addProject: (p) =>
    set((s) => ({ projects: [...s.projects, p], syncStatus: 'unsaved' })),
  updateProject: (id, updates) =>
    set((s) => ({
      projects: s.projects.map((p) =>
        p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
      ),
      syncStatus: 'unsaved',
    })),
  deleteProject: (id) =>
    set((s) => ({
      projects: s.projects.filter((p) => p.id !== id),
      tasks: s.tasks.filter((t) => t.projectId !== id),
      milestones: s.milestones.filter((m) => m.projectId !== id),
      phases: s.phases.filter((ph) => ph.projectId !== id),
      features: s.features.filter((f) => f.projectId !== id),
      notes: s.notes.filter((n) => n.projectId !== id),
      resources: s.resources.filter((r) => r.projectId !== id),
      sessions: s.sessions.filter((se) => se.projectId !== id),
      syncStatus: 'unsaved',
    })),

  addTask: (t) => set((s) => ({ tasks: [...s.tasks, t], syncStatus: 'unsaved' })),
  updateTask: (id, updates) =>
    set((s) => ({
      tasks: s.tasks.map((t) =>
        t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t
      ),
      syncStatus: 'unsaved',
    })),
  deleteTask: (id) =>
    set((s) => ({
      tasks: s.tasks.filter((t) => t.id !== id && t.parentTaskId !== id),
      syncStatus: 'unsaved',
    })),

  addMilestone: (m) =>
    set((s) => ({ milestones: [...s.milestones, m], syncStatus: 'unsaved' })),
  updateMilestone: (id, updates) =>
    set((s) => ({
      milestones: s.milestones.map((m) => (m.id === id ? { ...m, ...updates } : m)),
      syncStatus: 'unsaved',
    })),
  deleteMilestone: (id) =>
    set((s) => ({
      milestones: s.milestones.filter((m) => m.id !== id),
      syncStatus: 'unsaved',
    })),

  addFeature: (f) =>
    set((s) => ({ features: [...s.features, f], syncStatus: 'unsaved' })),
  updateFeature: (id, updates) =>
    set((s) => ({
      features: s.features.map((f) =>
        f.id === id ? { ...f, ...updates, updatedAt: new Date().toISOString() } : f
      ),
      syncStatus: 'unsaved',
    })),
  deleteFeature: (id) =>
    set((s) => ({
      features: s.features.filter((f) => f.id !== id),
      syncStatus: 'unsaved',
    })),

  addNote: (n) => set((s) => ({ notes: [...s.notes, n], syncStatus: 'unsaved' })),
  updateNote: (id, updates) =>
    set((s) => ({
      notes: s.notes.map((n) =>
        n.id === id ? { ...n, ...updates, updatedAt: new Date().toISOString() } : n
      ),
      syncStatus: 'unsaved',
    })),
  deleteNote: (id) =>
    set((s) => ({
      notes: s.notes.filter((n) => n.id !== id),
      syncStatus: 'unsaved',
    })),

  addIdea: (i) => set((s) => ({ ideas: [...s.ideas, i], syncStatus: 'unsaved' })),
  updateIdea: (id, updates) =>
    set((s) => ({
      ideas: s.ideas.map((i) =>
        i.id === id ? { ...i, ...updates, updatedAt: new Date().toISOString() } : i
      ),
      syncStatus: 'unsaved',
    })),

  convertIdeaToProject: (ideaId) => {
    const s = get();
    const idea = s.ideas.find((i) => i.id === ideaId);
    if (!idea) return '';
    const newId = crypto.randomUUID();
    const now = new Date().toISOString();
    const newProject: Project = {
      id: newId,
      name: idea.title,
      slug: idea.title.toLowerCase().replace(/\s+/g, '-'),
      description: idea.description,
      category: idea.category,
      status: 'planning',
      priority: idea.priority,
      progress: 0,
      updatedAt: now,
      createdAt: now,
    };
    set({
      projects: [...s.projects, newProject],
      ideas: s.ideas.map((i) =>
        i.id === ideaId
          ? { ...i, status: 'converted', convertedProjectId: newId, updatedAt: now }
          : i
      ),
      syncStatus: 'unsaved',
    });
    return newId;
  },

  addSession: (se) =>
    set((s) => ({ sessions: [...s.sessions, se], syncStatus: 'unsaved' })),
  deleteSession: (id) =>
    set((s) => ({
      sessions: s.sessions.filter((se) => se.id !== id),
      syncStatus: 'unsaved',
    })),

  performSync: async () => {
    const state = get();
    if (state.syncStatus === 'saving') return;
    set({ syncStatus: 'saving' });

    try {
      const workspaceData: WorkspaceData = {
        version: '1.0',
        projects: state.projects,
        tasks: state.tasks,
        milestones: state.milestones,
        phases: state.phases,
        features: state.features,
        notes: state.notes,
        resources: state.resources,
        ideas: state.ideas,
        sessions: state.sessions,
        activities: state.activities,
      };
      const updatedShas = await SyncEngine.pushWorkspace(
        workspaceData,
        state.remoteShas,
        false
      );
      saveStoredShas(updatedShas);
      set({ syncStatus: 'synced', remoteShas: updatedShas });
    } catch (err: unknown) {
      const syncErr = err as { type?: string };
      if (syncErr?.type === 'CONFLICT') {
        set({ syncStatus: 'conflict' });
      } else {
        set({ syncStatus: 'error' });
      }
    }
  },

  forcePushToGitHub: async () => {
    const state = get();
    if (state.syncStatus === 'saving') return;
    set({ syncStatus: 'saving' });

    try {
      const workspaceData: WorkspaceData = {
        version: '1.0',
        projects: state.projects,
        tasks: state.tasks,
        milestones: state.milestones,
        phases: state.phases,
        features: state.features,
        notes: state.notes,
        resources: state.resources,
        ideas: state.ideas,
        sessions: state.sessions,
        activities: state.activities,
      };
      const updatedShas = await SyncEngine.pushWorkspace(
        workspaceData,
        state.remoteShas,
        true
      );
      saveStoredShas(updatedShas);
      set({ syncStatus: 'synced', remoteShas: updatedShas });
    } catch {
      set({ syncStatus: 'error' });
    }
  },

  pullFromGitHub: async () => {
    const state = get();
    if (state.syncStatus === 'saving') return;
    set({ syncStatus: 'saving' });

    try {
      const { data, shas } = await SyncEngine.pullWorkspace();
      await IDBStorageService.saveWorkspace(data);
      saveStoredShas(shas);
      get().setData(data);
      set({ syncStatus: 'synced', remoteShas: shas });
    } catch {
      set({ syncStatus: 'error' });
    }
  },

  syncToGitHub: async () => {
    await get().performSync();
  },
}));

useAppStore.subscribe((state) => {
  if (state.isLoaded) {
    IDBStorageService.saveWorkspace({
      version: '1.0',
      projects: state.projects,
      tasks: state.tasks,
      milestones: state.milestones,
      phases: state.phases,
      features: state.features,
      notes: state.notes,
      resources: state.resources,
      ideas: state.ideas,
      sessions: state.sessions,
      activities: state.activities,
    });
  }
});
