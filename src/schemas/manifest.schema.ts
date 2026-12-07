import { z } from 'zod';

export const ManifestSchema = z.object({
  version: z.string(),
  lastUpdated: z.string().datetime(),
  files: z.record(z.string(), z.string()), // path: sha
});

export type Manifest = z.infer<typeof ManifestSchema>;
