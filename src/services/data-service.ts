import { WorkspaceSchema, WorkspaceData } from '../schemas/workspace.schema';
import { useAppStore } from '../store/app-store';

export const DataService = {
  exportWorkspace: () => {
    const state = useAppStore.getState();
    const data: WorkspaceData = {
      version: "1.0",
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
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `devcommand-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
  },

  validateAndImport: (jsonString: string) => {
    try {
      const data = JSON.parse(jsonString);
      const result = WorkspaceSchema.safeParse(data);
      
      if (!result.success) {
        throw new Error("Invalid workspace format: " + result.error.message);
      }
      
      return result.data;
    } catch (e) {
      throw e;
    }
  },

  applyWorkspace: (data: WorkspaceData) => {
    const { setProjects, setTasks, setMilestones, setPhases, setFeatures, setNotes, setResources, setIdeas, setSessions, setActivities } = useAppStore.getState();
    
    // Applying data to store
    setProjects(data.projects);
    setTasks(data.tasks);
    setMilestones(data.milestones);
    setPhases(data.phases);
    setFeatures(data.features);
    setNotes(data.notes);
    // Note: Resources, Ideas, Sessions, Activities need store updates if not previously exposed
  }
};
