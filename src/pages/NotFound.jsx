import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-9xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">404</h1>
      <p className="text-2xl font-semibold text-slate-600 dark:text-slate-400 mt-4">Page not found</p>
      <p className="text-slate-500 mt-2 mb-8 max-w-md">
        Sorry, we couldn't find the page you're looking for. Perhaps you've mistyped the URL or the page has been moved.
      </p>
      <Link to="/" className="btn btn-primary px-6 py-3">
        Return to Dashboard
      </Link>
    </div>
  );
}
