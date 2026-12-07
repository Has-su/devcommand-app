import { useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from './router';
import { useAppStore } from '../store/app-store';
import { IDBStorageService } from '../services/storage/storage-service';
import { StorageIndicator } from '../components/layout/StorageIndicator';
import { SyncIndicator } from '../components/layout/SyncIndicator';

export function App() {
  const { setData, setIsLoaded } = useAppStore();

  useEffect(() => {
    const init = async () => {
      try {
        const data = await IDBStorageService.loadWorkspace();
        setData(data);
        setIsLoaded(true);
      } catch (err) {
        console.error('Failed to load workspace', err);
        setIsLoaded(true);
      }
    };
    init();
  }, [setData, setIsLoaded]);

  return (
    <>
      <RouterProvider router={router} />
      <StorageIndicator />
      <SyncIndicator />
    </>
  );
}
