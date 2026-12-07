import { createHashRouter } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { DashboardPage } from '../pages/DashboardPage';
import { ProjectsPage } from '../pages/ProjectsPage';
import { ProjectWorkspacePage } from '../pages/ProjectWorkspacePage';

export const router = createHashRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'projects', element: <ProjectsPage /> },
      { path: 'projects/:projectId', element: <ProjectWorkspacePage /> },
      { path: 'tasks', element: <div>Tasks Page</div> },
      { path: 'roadmap', element: <div>Roadmap Page</div> },
      { path: 'ideas', element: <div>Ideas Page</div> },
      { path: 'activity', element: <div>Activity Page</div> },
      { path: 'settings', element: <div>Settings Page</div> },
    ],
  },
]);
