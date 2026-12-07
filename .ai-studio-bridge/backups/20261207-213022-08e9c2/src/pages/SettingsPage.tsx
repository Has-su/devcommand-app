import { useAppStore } from '../store/app-store';
import { DataService } from '../services/data-service';
import { IDBStorageService } from '../services/storage/storage-service';
import { PageHeader } from '../components/ui/page-header';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';

export function SettingsPage() {
  const { resetData, setData } = useAppStore();

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const json = await file.text();
    const data = DataService.validateAndImport(json);
    if (confirm("Restore this backup?")) {
      await IDBStorageService.saveWorkspace(data);
      setData(data);
      alert("Workspace restored!");
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <PageHeader title="Settings" />
      <section>
        <h3 className="text-lg font-semibold mb-4">Data Management</h3>
        <Card className="p-6 space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <p className="font-medium">Export Workspace</p>
              <p className="text-sm text-slate-500">Download current data.</p>
            </div>
            <Button variant="secondary" onClick={DataService.exportWorkspace}>Export JSON</Button>
          </div>
          <div className="flex justify-between items-center pt-4 border-t border-border">
            <div>
              <p className="font-medium">Import Workspace</p>
              <p className="text-sm text-slate-500">Restore from JSON file.</p>
            </div>
            <input type="file" accept=".json" onChange={handleImport} />
          </div>
          <div className="flex justify-between items-center pt-4 border-t border-border">
            <div>
              <p className="font-medium text-red-600">Reset Workspace</p>
              <p className="text-sm text-slate-500">Delete all local data.</p>
            </div>
            <Button variant="danger" onClick={() => { if(confirm("Clear all data?")) resetData(); }}>Reset</Button>
          </div>
        </Card>
      </section>
    </div>
  );
}
