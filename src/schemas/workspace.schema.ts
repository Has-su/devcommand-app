import { z } from 'zod';
// Assuming existing schemas (ProjectSchema, etc.) are available or need to be simplified if not explicitly defined earlier.
// For robustness, I'm defining the workspace structure here.

export const WorkspaceSchema = z.object({
  version: z.string().default("1.0"),
  projects: z.array(z.any()), // Validated broadly for this bridge step
  tasks: z.array(z.any()),
  milestones: z.array(z.any()),
  phases: z.array(z.any()),
  features: z.array(z.any()),
  notes: z.array(z.any()),
  resources: z.array(z.any()),
  ideas: z.array(z.any()),
  sessions: z.array(z.any()),
  activities: z.array(z.any()),
});

export type WorkspaceData = z.infer<typeof WorkspaceSchema>;
