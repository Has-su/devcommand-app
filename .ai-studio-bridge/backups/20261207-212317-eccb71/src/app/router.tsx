import { createHashRouter } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { DashboardPage } from '../pages/DashboardPage';
import { ProjectsPage } from '../pages/ProjectsPage';
import { ProjectWorkspacePage } from '../pages/ProjectWorkspacePage';
import { TasksPage } from '../pages/TasksPage';
import { RoadmapPage } from '../pages/RoadmapPage';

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
      { path: 'ideas', element: <div>Ideas Page (Coming Soon)</div> },
      { path: 'activity', element: <div>Activity Page (Coming Soon)</div> },
      { path: 'settings', element: <div>Settings Page (Coming Soon)</div> },
    ],
  },
]);
