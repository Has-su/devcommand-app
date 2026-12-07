import { GithubClient } from './github-client';

export interface SyncError {
  type: 'CONFLICT' | 'RATE_LIMIT' | 'NETWORK';
  message: string;
}

export const SyncEngine = {
  async getRemoteSha(path: string): Promise<string | null> {
    try {
      const data = await GithubClient.getFile(path);
      return data.sha;
    } catch {
      return null;
    }
  },

  async safeWrite(
    path: string,
    content: unknown,
    localKnownSha: string | null
  ): Promise<string> {
    const remoteSha = await this.getRemoteSha(path);

    if (localKnownSha && remoteSha !== localKnownSha) {
      throw {
        type: 'CONFLICT',
        message: `Conflict detected for ${path}. Remote SHA mismatch.`,
      };
    }

    const result = await GithubClient.updateFile(path, {
      message: `Update ${path} from DevCommand`,
      content: btoa(unescape(encodeURIComponent(JSON.stringify(content, null, 2)))),
      sha: remoteSha || undefined,
    });

    return result.content.sha;
  },
};
