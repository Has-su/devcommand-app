export interface Project {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  status: "idea" | "planning" | "in_progress" | "on_hold" | "completed" | "archived";
  priority: "low" | "medium" | "high" | "critical";
  progress: number;
  currentPhase?: string;
  currentFocus?: string;
  nextAction?: string;
  updatedAt: string;
  createdAt: string;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description?: string;
  status: "backlog" | "todo" | "in_progress" | "in_review" | "completed" | "blocked";
  priority: "low" | "medium" | "high" | "critical";
  startDate?: string;
  dueDate?: string;
  completedAt?: string;
  parentTaskId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Milestone {
  id: string;
  projectId: string;
  title: string;
  dueDate: string;
  status: "upcoming" | "in_progress" | "completed" | "delayed";
  priority: "low" | "medium" | "high" | "critical";
}

export interface Phase {
  id: string;
  projectId: string;
  name: string;
  status: "upcoming" | "in_progress" | "completed" | "on_hold";
  startDate?: string;
  targetDate?: string;
}

export interface Feature {
  id: string;
  projectId: string;
  name: string;
  description: string;
  status: "planned" | "in_development" | "completed" | "postponed" | "cancelled";
  priority: "low" | "medium" | "high" | "critical";
  category: string;
  taskIds: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Note {
  id: string;
  projectId?: string | null;
  title: string;
  content: string;
  category: string;
  tags: string[];
  pinned: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Resource {
  id: string;
  projectId: string;
  title: string;
  url: string;
  type: "github" | "website" | "documentation" | "design" | "other";
}

export interface Idea {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  priority: "low" | "medium" | "high" | "critical";
  status: "inbox" | "evaluating" | "approved" | "rejected" | "converted";
  createdAt: string;
  updatedAt: string;
  convertedProjectId?: string;
}

export interface DevelopmentSession {
  id: string;
  projectId: string;
  date: string;
  durationMinutes?: number;
  workedOn: string;
  accomplishments: string;
  nextAction: string;
  createdAt: string;
}

export interface Activity {
  id: string;
  type: "project" | "task" | "milestone";
  message: string;
  timestamp: string;
  projectId?: string;
}
