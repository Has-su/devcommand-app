export interface Feature {
  id: string;
  projectId: string;
  name: string;
  description: string;
  status: "planned" | "in_development" | "completed" | "postponed" | "cancelled";
  priority: "low" | "medium" | "high" | "critical";
  category: string;
  taskIds: string[]; // Associated task IDs
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

// Ensure other types are preserved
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

// ... Milestone, Phase, Activity kept as previously defined
