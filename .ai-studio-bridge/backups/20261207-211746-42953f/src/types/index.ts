export interface Project {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  status: "idea" | "planning" | "in_progress" | "on_hold" | "completed" | "archived";
  priority: "low" | "medium" | "high" | "critical";
  progress: number;
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  status: "backlog" | "todo" | "in_progress" | "in_review" | "completed" | "blocked";
  priority: "low" | "medium" | "high" | "critical";
  createdAt: string;
  updatedAt: string;
}

// Minimal types for foundation; will expand as we implement features
