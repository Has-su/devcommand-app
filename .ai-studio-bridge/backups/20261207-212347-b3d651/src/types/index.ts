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

// Ensure other types are preserved from previous parts...
export interface Project {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  status: "idea" | "planning" | "in_progress" | "on_hold" | "completed" | "archived";
  priority: "low" | "medium" | "high" | "critical";
  progress: number;
  updatedAt: string;
}
