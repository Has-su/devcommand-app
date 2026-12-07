import Dexie, { Table } from 'dexie';
import { Project, Task, Milestone, Phase, Feature, Note, Resource, Idea, DevelopmentSession, Activity } from '../../types';

export class DevCommandDB extends Dexie {
  projects!: Table<Project>;
  tasks!: Table<Task>;
  milestones!: Table<Milestone>;
  phases!: Table<Phase>;
  features!: Table<Feature>;
  notes!: Table<Note>;
  resources!: Table<Resource>;
  ideas!: Table<Idea>;
  sessions!: Table<DevelopmentSession>;
  activities!: Table<Activity>;

  constructor() {
    super('DevCommandDB');
    this.version(1).stores({
      projects: 'id, name, status',
      tasks: 'id, projectId, status',
      milestones: 'id, projectId',
      phases: 'id, projectId',
      features: 'id, projectId',
      notes: 'id, projectId',
      resources: 'id, projectId',
      ideas: 'id',
      sessions: 'id, projectId',
      activities: 'id, projectId'
    });
  }
}

export const db = new DevCommandDB();
