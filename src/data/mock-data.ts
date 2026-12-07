import { Project } from '../types';

export const MOCK_PROJECTS: Project[] = [
  {
    id: '1',
    name: 'DevCommand',
    slug: 'devcommand',
    description: 'Personal SaaS Development Command Center',
    category: 'Productivity',
    status: 'in_progress',
    priority: 'critical',
    progress: 45,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Portfolio Website',
    slug: 'portfolio-v2',
    description: 'Next.js based personal portfolio',
    category: 'Web',
    status: 'planning',
    priority: 'medium',
    progress: 10,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];
