# DevCommand Deployment Guide

This document outlines the steps to deploy your DevCommand instance.

## 1. Prepare Data Repository
1. Create a **Private** GitHub repository named `devcommand-data`.
2. Initialize the file structure:
   - Create empty directories: `projects/`, `tasks/`, `phases/`, `milestones/`, `features/`, `notes/`, `resources/`, `ideas/`, `sessions/`, `activity/`, `backups/`.
   - Create `manifest.json`:
     ```json
     {
       "version": "1.0",
       "lastUpdated": "2026-12-07T00:00:00Z",
       "files": {}
     }
     ```
3. Generate a GitHub **Fine-grained Personal Access Token (PAT)**:
   - Scope: `Repository permissions` -> `Contents` (Read & Write).
   - Ensure the token only has access to the `devcommand-data` repository.

## 2. Deploy Cloudflare Worker
1. Log in to your Cloudflare Dashboard -> **Workers & Pages**.
2. Create a new Worker.
3. Paste the `backend/worker.js` code into the editor.
4. **Configure Secrets**:
   - `GITHUB_TOKEN`: The PAT you generated in step 1.
   - `GITHUB_REPO`: `your-username/devcommand-data`.
5. Deploy and note the assigned `.workers.dev` URL.

## 3. Configure Frontend
1. In your frontend repository (`devcommand-app`), create a `.env` file:
   ```env
   VITE_GITHUB_PROXY_URL=https://your-worker-url.workers.dev
```
Update vite.config.ts if your GitHub Pages URL is not the root domain (e.g., if you are hosting at username.github.io/devcommand/, ensure base is set to /devcommand/).
4. GitHub Actions Deployment
Push your code to the main branch of your devcommand-app repository.
Navigate to Settings > Pages
 in your repository.
Set Build and deployment > Source
 to GitHub Actions
.
The .github/workflows/deploy.yml included in this project will automatically build and deploy the app whenever you push to main.
5. Verify & Test
Access your hosted DevCommand URL.
Go to Settings
.
Enter your Worker URL and click "Test Connection".
If successful, trigger a manual "Sync Now" to verify connectivity with your private devcommand-data repository.
Security Warning
NEVER
 expose your GitHub PAT in the frontend code.
The Cloudflare Worker is the only authorized component that should interact with your GitHub credentials.
Periodically rotate your GitHub PAT and review repository access logs.

