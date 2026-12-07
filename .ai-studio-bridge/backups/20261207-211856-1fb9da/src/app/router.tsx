import { createHashRouter } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { DashboardPage } from '../pages/DashboardPage';
import { ProjectsPage } from '../pages/ProjectsPage';

export const router = createHashRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'projects', element: <ProjectsPage /> },
      { path: 'tasks', element: <div>Tasks Page (Coming Soon)</div> },
      { path: 'roadmap', element: <div>Roadmap Page (Coming Soon)</div> },
      { path: 'ideas', element: <div>Ideas Page (Coming Soon)</div> },
      { path: 'activity', element: <div>Activity Page (Coming Soon)</div> },
      { path: 'settings', element: <div>Settings Page (Coming Soon)</div> },
    ],
  },
]);
