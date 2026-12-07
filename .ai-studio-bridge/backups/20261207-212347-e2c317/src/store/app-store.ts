import { create } from 'zustand';
import { Project, Task, Milestone, Phase, Activity, Feature, Idea, Note } from '../types';

interface AppState {
  projects: Project[];
  tasks: Task[];
  milestones: Milestone[];
  phases: Phase[];
  features: Feature[];
  ideas: Idea[];
  notes: Note[];
  
  // Idea Actions
  addIdea: (i: Idea) => void;
  updateIdea: (id: string, updates: Partial<Idea>) => void;
  convertIdeaToProject: (ideaId: string) => string;
  
  // Note Actions
  addNote: (n: Note) => void;
  updateNote: (id: string, updates: Partial<Note>) => void;
  deleteNote: (id: string) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  projects: [],
  tasks: [],
  milestones: [],
  phases: [],
  features: [],
  ideas: [],
  notes: [],
  
  addIdea: (i) => set(state => ({ ideas: [...state.ideas, i] })),
  updateIdea: (id, updates) => set(state => ({
    ideas: state.ideas.map(i => i.id === id ? { ...i, ...updates, updatedAt: new Date().toISOString() } : i)
  })),
  
  convertIdeaToProject: (ideaId) => {
    const state = get();
    const idea = state.ideas.find(i => i.id === ideaId);
    if (!idea) return '';

    const newProjectId = crypto.randomUUID();
    const newProject: Project = {
      id: newProjectId,
      name: idea.title,
      slug: idea.title.toLowerCase().replace(/ /g, '-'),
      description: idea.description,
      category: idea.category,
      status: 'planning',
      priority: idea.priority,
      progress: 0,
      updatedAt: new Date().toISOString()
    };

    set({
      projects: [...state.projects, newProject],
      ideas: state.ideas.map(i => i.id === ideaId ? { ...i, status: 'converted', convertedProjectId: newProjectId, updatedAt: new Date().toISOString() } : i)
    });
    return newProjectId;
  },

  addNote: (n) => set(state => ({ notes: [...state.notes, n] })),
  updateNote: (id, updates) => set(state => ({
    notes: state.notes.map(n => n.id === id ? { ...n, ...updates, updatedAt: new Date().toISOString() } : n)
  })),
  deleteNote: (id) => set(state => ({
    notes: state.notes.filter(n => n.id !== id)
  })),
}));
