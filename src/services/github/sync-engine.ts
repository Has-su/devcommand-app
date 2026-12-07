import { GithubClient } from './github-client';
import { WorkspaceData, WorkspaceSchema } from '../../schemas/workspace.schema';
import { Manifest } from '../../schemas/manifest.schema';

export interface SyncError {
  type: 'CONFLICT' | 'RATE_LIMIT' | 'NETWORK';
  message: string;
}

const WORKSPACE_FILES: Array<{ key: keyof Omit<WorkspaceData, 'version'>; path: string }> = [
  { key: 'projects', path: '/projects/projects.json' },
  { key: 'tasks', path: '/tasks/tasks.json' },
  { key: 'phases', path: '/phases/phases.json' },
  { key: 'milestones', path: '/milestones/milestones.json' },
  { key: 'features', path: '/features/features.json' },
  { key: 'notes', path: '/notes/notes.json' },
  { key: 'resources', path: '/resources/resources.json' },
  { key: 'ideas', path: '/ideas/ideas.json' },
  { key: 'sessions', path: '/sessions/sessions.json' },
  { key: 'activities', path: '/activity/activity.json' },
];

function decodeBase64(base64: string): string {
  const cleaned = base64.replace(/\n/g, '');
  return decodeURIComponent(escape(atob(cleaned)));
}

function encodeBase64(text: string): string {
  return btoa(unescape(encodeURIComponent(text)));
}

export const SyncEngine = {
  async getRemoteSha(path: string): Promise<string | null> {
    try {
      const data = await GithubClient.getFile(path);
      return data.sha || null;
    } catch {
      return null;
    }
  },

  async testConnection(): Promise<Manifest> {
    const data = await GithubClient.getFile('/manifest.json');
    return JSON.parse(decodeBase64(data.content)) as Manifest;
  },

  async safeWrite(
    path: string,
    content: unknown,
    localKnownSha: string | null,
    force = false
  ): Promise<string> {
    const remoteSha = await this.getRemoteSha(path);

    if (!force && remoteSha && localKnownSha !== remoteSha) {
      throw {
        type: 'CONFLICT',
        message: `Conflict detected for ${path}. Remote SHA mismatch.`,
      };
    }

    const result = await GithubClient.updateFile(path, {
      message: `Update ${path} from DevCommand`,
      content: encodeBase64(JSON.stringify(content, null, 2)),
      sha: remoteSha || undefined,
    });

    return result.content.sha;
  },

  async pullWorkspace(): Promise<{
    data: WorkspaceData;
    shas: Record<string, string>;
  }> {
    const manifestFile = await GithubClient.getFile('/manifest.json');
    const shas: Record<string, string> = {
      '/manifest.json': manifestFile.sha,
    };

    const rawData: Record<string, unknown> = { version: '1.0' };

    for (const entry of WORKSPACE_FILES) {
      try {
        const fileRes = await GithubClient.getFile(entry.path);
        shas[entry.path] = fileRes.sha;
        rawData[entry.key] = JSON.parse(decodeBase64(fileRes.content));
      } catch {
        rawData[entry.key] = [];
      }
    }

    const validated = WorkspaceSchema.parse(rawData);
    return { data: validated, shas };
  },

  async pushWorkspace(
    data: WorkspaceData,
    knownShas: Record<string, string>,
    force = false
  ): Promise<Record<string, string>> {
    const updatedShas: Record<string, string> = { ...knownShas };

    for (const entry of WORKSPACE_FILES) {
      const newSha = await this.safeWrite(
        entry.path,
        data[entry.key],
        knownShas[entry.path] || null,
        force
      );
      updatedShas[entry.path] = newSha;
    }

    const manifestPayload: Manifest = {
      version: '1.0',
      lastUpdated: new Date().toISOString(),
      files: Object.fromEntries(
        WORKSPACE_FILES.map((entry) => [
          entry.path.replace(/^\//, ''),
          updatedShas[entry.path] || '',
        ])
      ),
    };

    const manifestSha = await this.safeWrite(
      '/manifest.json',
      manifestPayload,
      knownShas['/manifest.json'] || null,
      force
    );
    updatedShas['/manifest.json'] = manifestSha;

    return updatedShas;
  },
};
