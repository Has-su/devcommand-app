import { useRouteError, isRouteErrorResponse } from 'react-router-dom';

export function ErrorBoundary() {
  const error = useRouteError();
  
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center">
      <h1 className="text-2xl font-bold mb-2">Something went wrong</h1>
      <p className="text-slate-600 mb-6">
        {isRouteErrorResponse(error) ? error.statusText : "An unexpected error occurred."}
      </p>
      <a href="/" className="px-4 py-2 bg-indigo-600 text-white rounded-lg">Return Home</a>
    </div>
  );
}
