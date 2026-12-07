export function getProxyUrl(): string {
  const localOverride = localStorage.getItem('github_proxy_url') || '';
  const buildEnvUrl = import.meta.env.VITE_GITHUB_PROXY_URL || '';
  return (localOverride || buildEnvUrl).trim().replace(/\/+$/, '');
}

export async function githubRequest(path: string, options: RequestInit = {}) {
  const proxyUrl = getProxyUrl();
  if (!proxyUrl) {
    throw new Error(
      'GitHub Proxy URL is not configured. Add your Cloudflare Worker URL in Settings.'
    );
  }

  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const response = await fetch(`${proxyUrl}${normalizedPath}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.message || `GitHub API Error (${response.status})`
    );
  }

  return response.json();
}

export const GithubClient = {
  getFile: (path: string) => githubRequest(path),

  updateFile: (
    path: string,
    data: { message: string; content: string; sha?: string }
  ) =>
    githubRequest(path, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
};
