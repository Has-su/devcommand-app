import { GithubClient } from './github-client';
import { Manifest } from '../../schemas/manifest.schema';

export const GithubSyncService = {
  async fetchManifest(): Promise<Manifest> {
    const data = await GithubClient.getFile('/manifest.json');
    // Decode base64 content from GitHub
    const decoded = atob(data.content);
    return JSON.parse(decoded);
  },

  async loadWorkspace() {
    const manifest = await this.fetchManifest();
    
    // Fetch individual entity files based on manifest
    const files = await Promise.all(
      Object.keys(manifest.files).map(async (path) => {
        const data = await GithubClient.getFile(`/${path}`);
        return { path, content: JSON.parse(atob(data.content)), sha: data.sha };
      })
    );

    return { manifest, files };
  }
};
