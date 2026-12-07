import { useState } from 'react';
import { useAppStore } from '../store/app-store';
import { DataService } from '../services/data-service';
import { PageHeader } from '../components/ui/page-header';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';

export function SettingsPage() {
  const { resetData } = useAppStore();
  const [importError, setImportError] = useState('');

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = event.target?.result as string;
        const data = DataService.validateAndImport(json);
        if (confirm("This will overwrite your current workspace. Are you sure?")) {
          useAppStore.getState().setData(data);
          alert("Workspace imported successfully!");
        }
      } catch (err: any) {
        setImportError(err.message);
      }
    };
    reader.readAsText(file);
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
              <p className="text-sm text-slate-500">Download a full JSON backup of all data.</p>
            </div>
            <Button variant="secondary" onClick={DataService.exportWorkspace}>Export JSON</Button>
          </div>
          
          <div className="flex justify-between items-center pt-4 border-t border-border">
            <div>
              <p className="font-medium">Import Workspace</p>
              <p className="text-sm text-slate-500">Restore from a previous backup.</p>
              {importError && <p className="text-red-600 text-xs mt-1">{importError}</p>}
            </div>
            <input type="file" accept=".json" onChange={handleImport} className="block text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100" />
          </div>

          <div className="flex justify-between items-center pt-4 border-t border-border">
            <div>
              <p className="font-medium text-red-600">Reset Workspace</p>
              <p className="text-sm text-slate-500">Delete all data and start fresh.</p>
            </div>
            <Button variant="danger" onClick={() => { if(confirm("Are you sure? This cannot be undone.")) resetData(); }}>Reset</Button>
          </div>
        </Card>
      </section>

      <section>
        <h3 className="text-lg font-semibold mb-4">GitHub Connection</h3>
        <Card className="p-6">
          <p className="text-sm text-slate-600 italic">GitHub synchronization is available in DevCommand Pro. Manual JSON import/export is supported in the local version.</p>
        </Card>
      </section>
    </div>
  );
}
