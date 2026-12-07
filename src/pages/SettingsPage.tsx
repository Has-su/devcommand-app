import { useState } from 'react';
import { useAppStore } from '../store/app-store';
import { DataService } from '../services/data-service';
import { IDBStorageService } from '../services/storage/storage-service';
import { SyncEngine } from '../services/github/sync-engine';
import { getProxyUrl } from '../services/github/github-client';
import { PageHeader } from '../components/ui/page-header';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';

export function SettingsPage() {
  const { syncStatus, performSync, pullFromGitHub, resetData, setData } = useAppStore();
  const [importError, setImportError] = useState('');
  const [syncMessage, setSyncMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [proxyUrl, setProxyUrl] = useState(
    () => localStorage.getItem('github_proxy_url') || ''
  );

  const activeProxyUrl = getProxyUrl();
  const buildEnvUrl = import.meta.env.VITE_GITHUB_PROXY_URL || '';

  const handleTestConnection = async () => {
    setSyncMessage(null);
    try {
      const manifest = await SyncEngine.testConnection();
      setSyncMessage({
        type: 'success',
        text: `Connected! Remote manifest v${manifest.version} (Last updated: ${manifest.lastUpdated})`,
      });
    } catch (err: unknown) {
      setSyncMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Connection failed.',
      });
    }
  };

  const handlePull = async () => {
    setSyncMessage(null);
    if (
      !confirm(
        'Pulling from GitHub will replace your local browser data with the remote repository data. Continue?'
      )
    ) {
      return;
    }
    await pullFromGitHub();
    const status = useAppStore.getState().syncStatus;
    if (status === 'synced') {
      setSyncMessage({ type: 'success', text: 'Workspace loaded from GitHub!' });
    } else {
      setSyncMessage({
        type: 'error',
        text: 'Failed to pull workspace from GitHub. Check your Worker URL and manifest.json.',
      });
    }
  };

  const handlePush = async () => {
    setSyncMessage(null);
    await performSync();
    const status = useAppStore.getState().syncStatus;
    if (status === 'synced') {
      setSyncMessage({ type: 'success', text: 'Workspace saved to GitHub!' });
    } else if (status === 'conflict') {
      setSyncMessage({
        type: 'error',
        text: 'Conflict detected! Click the Conflict button at the bottom-left to resolve.',
      });
    } else {
      setSyncMessage({
        type: 'error',
        text: 'Failed to push workspace to GitHub.',
      });
    }
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError('');
    try {
      const json = await file.text();
      const data = DataService.validateAndImport(json);
      if (confirm('This will replace your current workspace. Are you sure?')) {
        await IDBStorageService.saveWorkspace(data);
        setData(data);
        alert('Workspace restored successfully!');
      }
    } catch (err: unknown) {
      setImportError(err instanceof Error ? err.message : 'Failed to import JSON');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <PageHeader title="Settings" />

      <section>
        <h3 className="text-lg font-semibold mb-4">GitHub Synchronization</h3>
        <Card className="p-6 space-y-4">
          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <p className="font-medium">Connection Status</p>
              <p className="text-sm text-slate-500 capitalize">{syncStatus}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div
                className={`w-3 h-3 rounded-full mr-1 ${
                  syncStatus === 'synced'
                    ? 'bg-green-500'
                    : syncStatus === 'error' || syncStatus === 'conflict'
                    ? 'bg-red-500'
                    : 'bg-amber-500'
                }`}
              />
              <Button variant="secondary" onClick={handleTestConnection}>
                Test Connection
              </Button>
              <Button variant="secondary" onClick={handlePull}>
                Load from GitHub
              </Button>
              <Button onClick={handlePush}>Sync Now</Button>
            </div>
          </div>

          {syncMessage && (
            <div
              className={`p-3 rounded-lg text-sm border ${
                syncMessage.type === 'success'
                  ? 'bg-green-50 text-green-700 border-green-200'
                  : 'bg-red-50 text-red-700 border-red-200'
              }`}
            >
              {syncMessage.text}
            </div>
          )}

          <div className="pt-4 border-t border-border space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              Cloudflare Worker Proxy URL Override
            </label>
            <input
              type="url"
              value={proxyUrl}
              placeholder={buildEnvUrl || 'https://your-worker.workers.dev'}
              onChange={(e) => {
                setProxyUrl(e.target.value);
                localStorage.setItem('github_proxy_url', e.target.value);
              }}
              className="w-full p-2 border border-border rounded-lg text-sm"
            />
            <p className="text-xs text-slate-500">
              Active URL: {activeProxyUrl || 'Not configured'}
              {buildEnvUrl && !proxyUrl ? ' (from VITE_GITHUB_PROXY_URL build variable)' : ''}
            </p>
          </div>
        </Card>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-4">Data Management</h3>
        <Card className="p-6 space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <p className="font-medium">Export Workspace</p>
              <p className="text-sm text-slate-500">
                Download a complete JSON backup of all data.
              </p>
            </div>
            <Button variant="secondary" onClick={DataService.exportWorkspace}>
              Export JSON
            </Button>
          </div>

          <div className="flex justify-between items-center pt-4 border-t border-border">
            <div>
              <p className="font-medium">Import Workspace</p>
              <p className="text-sm text-slate-500">Restore from a JSON backup file.</p>
              {importError && (
                <p className="text-red-600 text-xs mt-1">{importError}</p>
              )}
            </div>
            <input
              type="file"
              accept=".json"
              onChange={handleImport}
              className="block text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
            />
          </div>

          <div className="flex justify-between items-center pt-4 border-t border-border">
            <div>
              <p className="font-medium text-red-600">Reset Workspace</p>
              <p className="text-sm text-slate-500">
                Delete all local data and start fresh.
              </p>
            </div>
            <Button
              variant="danger"
              onClick={() => {
                if (confirm('Clear all local data? This cannot be undone.')) {
                  resetData();
                }
              }}
            >
              Reset
            </Button>
          </div>
        </Card>
      </section>
    </div>
  );
}
