// Base client for communicating with the Worker Proxy
const PROXY_URL = import.meta.env.VITE_GITHUB_PROXY_URL;

export async function githubRequest(path: string, options: RequestInit = {}) {
  const response = await fetch(`${PROXY_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    }
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'GitHub API Error');
  }

  return response.json();
}

export const GithubClient = {
  // Get content (returns base64 encoded string or array of files)
  getFile: (path: string) => githubRequest(path),
  
  // Put content (requires message, content (base64), sha)
  updateFile: (path: string, data: { message: string; content: string; sha?: string }) => 
    githubRequest(path, {
      method: 'PUT',
      body: JSON.stringify(data)
    })
};
