import { useAppStore } from '../store/app-store';
import { PageHeader } from '../components/ui/page-header';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';

export function SettingsPage() {
  const { syncStatus } = useAppStore();

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <PageHeader title="Settings" />
      
      <section>
        <h3 className="text-lg font-semibold mb-4">GitHub Synchronization</h3>
        <Card className="p-6 space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <p className="font-medium">Connection Status</p>
              <p className="text-sm text-slate-500 capitalize">{syncStatus}</p>
            </div>
            <div className={`w-3 h-3 rounded-full ${syncStatus === 'synced' ? 'bg-green-500' : 'bg-amber-500'}`} />
          </div>
          <div className="pt-4 border-t border-border">
            <p className="text-sm text-slate-600 mb-4">
              Configure your environment variables and ensure the Proxy URL is set to sync data automatically.
            </p>
          </div>
        </Card>
      </section>
    </div>
  );
}
