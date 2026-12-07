import { useLocation, Link } from 'react-router-dom';

export function Breadcrumbs() {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  return (
    <nav className="flex items-center space-x-2 text-sm text-slate-500 mb-4">
      <Link to="/" className="hover:text-indigo-600">Dashboard</Link>
      {pathnames.map((value, index) => {
        const last = index === pathnames.length - 1;
        const to = `/${pathnames.slice(0, index + 1).join('/')}`;
        return (
          <div key={to} className="flex items-center space-x-2">
            <span className="text-slate-300">/</span>
            {last ? (
              <span className="font-medium text-slate-900 capitalize">{value.replace(/-/g, ' ')}</span>
            ) : (
              <Link to={to} className="hover:text-indigo-600 capitalize">{value.replace(/-/g, ' ')}</Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}
