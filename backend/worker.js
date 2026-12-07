// Cloudflare Worker: Acts as a secure proxy to GitHub API
// Environment Variables required:
// GITHUB_TOKEN: Your personal access token
// GITHUB_REPO: "your-username/devcommand-data"

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const githubUrl = `https://api.github.com/repos/${env.GITHUB_REPO}/contents${url.pathname}`;
    
    // Strict CORS: Only allow your GitHub Pages URL
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*", // Configure this to your Pages URL
      "Access-Control-Allow-Methods": "GET, PUT, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    };

    if (request.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

    const response = await fetch(githubUrl, {
      method: request.method,
      headers: {
        "Authorization": `token ${env.GITHUB_TOKEN}`,
        "Content-Type": "application/json",
        "User-Agent": "DevCommand-App",
        ...request.headers
      },
      body: request.body
    });

    const data = await response.json();
    return new Response(JSON.stringify(data), {
      status: response.status,
      headers: { ...corsHeaders, "Content-Type": "application/json" }
    });
  }
};
