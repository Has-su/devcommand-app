export interface Phase {
  id: string;
  projectId: string;
  name: string;
  status: "upcoming" | "in_progress" | "completed" | "on_hold";
  startDate?: string;
  targetDate?: string;
}

export interface Milestone {
  id: string;
  projectId: string;
  phaseId?: string;
  title: string;
  description?: string;
  dueDate: string;
  status: "upcoming" | "in_progress" | "completed" | "delayed";
  priority: "low" | "medium" | "high" | "critical";
}

// ... Keep existing Task, Project, Activity, Feature, Note, Resource types
