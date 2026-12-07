import { GithubClient } from './github-client';
import { WorkspaceData } from '../../schemas/workspace.schema';

export interface SyncError {
  type: 'CONFLICT' | 'RATE_LIMIT' | 'NETWORK';
  message: string;
}

export const SyncEngine = {
  // Fetches current SHA for a specific file from GitHub
  async getRemoteSha(path: string): Promise<string | null> {
    try {
      const data = await GithubClient.getFile(path);
      return data.sha;
    } catch (e) {
      return null; // File might not exist
    }
  },

  async safeWrite(path: string, content: any, localKnownSha: string | null): Promise<string> {
    // 1. Verify remote SHA
    const remoteSha = await this.getRemoteSha(path);
    
    // 2. Conflict Check
    if (localKnownSha && remoteSha !== localKnownSha) {
      throw { type: 'CONFLICT', message: `Conflict detected for ${path}. Remote SHA mismatch.` };
    }

    // 3. Perform write
    const result = await GithubClient.updateFile(path, {
      message: `Update ${path} from DevCommand`,
      content: btoa(unescape(encodeURIComponent(JSON.stringify(content, null, 2)))),
      sha: remoteSha || undefined
    });

    return result.content.sha;
  }
};
