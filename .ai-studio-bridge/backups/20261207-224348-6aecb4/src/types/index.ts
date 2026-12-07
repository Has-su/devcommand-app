export interface DevelopmentSession {
  id: string;
  projectId: string;
  date: string;
  durationMinutes?: number;
  workedOn: string;
  accomplishments: string;
  remainingWork?: string;
  blockers?: string;
  nextAction: string;
  relatedTaskIds: string[];
  createdAt: string;
}

// Ensure previous types (Project, Task, etc.) are included here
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
