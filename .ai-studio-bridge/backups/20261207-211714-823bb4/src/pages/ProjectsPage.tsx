import { useAppStore } from '../store/app-store';

export function ProjectsPage() {
  const { projects } = useAppStore();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Projects</h2>
        <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm">New Project</button>
      </div>
      
      <div className="grid grid-cols-1 gap-4">
        {projects.map((project) => (
          <div key={project.id} className="p-4 bg-white border border-border rounded-lg shadow-sm">
            <h3 className="font-semibold">{project.name}</h3>
            <p className="text-sm text-text-secondary">{project.description}</p>
            <div className="mt-2 text-xs uppercase tracking-wider font-semibold text-primary">
              {project.status}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
