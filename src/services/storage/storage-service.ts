import { db } from './db';
import { WorkspaceData } from '../../schemas/workspace.schema';

export interface StorageService {
  saveWorkspace: (data: WorkspaceData) => Promise<void>;
  loadWorkspace: () => Promise<WorkspaceData>;
  clearAll: () => Promise<void>;
}

export const IDBStorageService: StorageService = {
  async saveWorkspace(data: WorkspaceData) {
    const tables = [
      db.projects, 
      db.tasks, 
      db.milestones, 
      db.phases, 
      db.features, 
      db.notes, 
      db.resources, 
      db.ideas, 
      db.sessions, 
      db.activities
    ];
    
    await db.transaction('rw', tables, async () => {
      await db.projects.clear(); 
      await db.projects.bulkAdd(data.projects);
      
      await db.tasks.clear(); 
      await db.tasks.bulkAdd(data.tasks);

      await db.milestones.clear(); 
      await db.milestones.bulkAdd(data.milestones);

      await db.phases.clear(); 
      await db.phases.bulkAdd(data.phases);

      await db.features.clear(); 
      await db.features.bulkAdd(data.features);

      await db.notes.clear(); 
      await db.notes.bulkAdd(data.notes);

      await db.resources.clear(); 
      await db.resources.bulkAdd(data.resources);

      await db.ideas.clear(); 
      await db.ideas.bulkAdd(data.ideas);

      await db.sessions.clear(); 
      await db.sessions.bulkAdd(data.sessions);

      await db.activities.clear(); 
      await db.activities.bulkAdd(data.activities);
    });
  },

  async loadWorkspace(): Promise<WorkspaceData> {
    const [
      projects, 
      tasks, 
      milestones, 
      phases, 
      features, 
      notes, 
      resources, 
      ideas, 
      sessions, 
      activities
    ] = await Promise.all([
      db.projects.toArray(),
      db.tasks.toArray(),
      db.milestones.toArray(),
      db.phases.toArray(),
      db.features.toArray(),
      db.notes.toArray(),
      db.resources.toArray(),
      db.ideas.toArray(),
      db.sessions.toArray(),
      db.activities.toArray(),
    ]);

    return {
      version: "1.0",
      projects, 
      tasks, 
      milestones, 
      phases, 
      features, 
      notes, 
      resources, 
      ideas, 
      sessions, 
      activities
    };
  },

  async clearAll() {
    await db.delete();
    await db.open();
  }
};
