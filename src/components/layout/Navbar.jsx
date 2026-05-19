import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { LogOut, LayoutDashboard, Command, Bell, Search } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="glass-panel sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-8">
            <Link to="/dashboard" className="flex items-center space-x-2 group">
              <div className="bg-gradient-to-br from-primary-500 to-primary-700 text-white p-1.5 rounded-lg shadow-md group-hover:shadow-lg transition-all duration-300 group-hover:scale-105">
                <Command className="h-5 w-5" />
              </div>
              <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400">
                Anastrello
              </span>
            </Link>
            <div className="hidden sm:flex items-center space-x-1">
              <Link to="/dashboard" className="inline-flex items-center px-3 py-2 rounded-md text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                <LayoutDashboard className="h-4 w-4 mr-2 opacity-70" />
                Dashboard
              </Link>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex relative group">
              <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="input-field pl-9 h-9 bg-slate-100/50 dark:bg-slate-800/50 focus:bg-white dark:focus:bg-slate-900 w-64 transition-all"
              />
            </div>
            
            <button className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-2 h-2 w-2 bg-red-500 rounded-full border border-white dark:border-slate-900"></span>
            </button>
            
            <div className="h-8 w-px bg-slate-200 dark:bg-slate-700 mx-2"></div>
            
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-primary-400 to-emerald-400 p-[2px]">
                <div className="h-full w-full rounded-full bg-white dark:bg-slate-900 flex items-center justify-center">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                  </span>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="btn btn-outline text-xs px-3 py-1.5 h-8 border-slate-200 dark:border-slate-700 hover:border-red-200 hover:text-red-600 dark:hover:border-red-900/50 dark:hover:text-red-400 transition-colors"
              >
                <LogOut className="h-3.5 w-3.5 mr-1.5" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
