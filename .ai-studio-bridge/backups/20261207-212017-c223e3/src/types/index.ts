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
}

export interface Milestone {
  id: string;
  projectId: string;
  title: string;
  dueDate: string;
  status: "upcoming" | "in_progress" | "completed" | "delayed";
}

export interface Activity {
  id: string;
  type: "project" | "task" | "milestone";
  message: string;
  timestamp: string;
}
