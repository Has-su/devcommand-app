import { createHashRouter } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { DashboardPage } from '../pages/DashboardPage';
import { ProjectsPage } from '../pages/ProjectsPage';
import { ProjectWorkspacePage } from '../pages/ProjectWorkspacePage';
import { TasksPage } from '../pages/TasksPage';
import { RoadmapPage } from '../pages/RoadmapPage';
import { IdeasPage } from '../pages/IdeasPage';
import { NotesPage } from '../pages/NotesPage';
import { ActivityPage } from '../pages/ActivityPage';

export const router = createHashRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'projects', element: <ProjectsPage /> },
      { path: 'projects/:projectId', element: <ProjectWorkspacePage /> },
      { path: 'tasks', element: <TasksPage /> },
      { path: 'roadmap', element: <RoadmapPage /> },
      { path: 'ideas', element: <IdeasPage /> },
      { path: 'notes', element: <NotesPage /> },
      { path: 'activity', element: <ActivityPage /> },
      { path: 'settings', element: <div className="p-8 text-slate-500">Settings implementation is out of scope for v1.0.</div> },
    ],
  },
]);
