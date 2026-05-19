import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useTasks } from '../contexts/TaskContext';
import { FolderKanban, Clock, Activity, ArrowRight, TrendingUp, Users } from 'lucide-react';
import { cn } from '../utils/cn';
import Modal from '../components/common/Modal';

export default function Dashboard() {
  const { boards, tasks, addBoard } = useTasks();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newBoardName, setNewBoardName] = useState('');

  const totalTasks = Object.keys(tasks).length;
  const doneTasks = Object.values(tasks).filter(t => t.status === 'done').length;
  const progressPercentage = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

  const handleCreateBoard = (e) => {
    e.preventDefault();
    if (newBoardName.trim()) {
      const newId = addBoard(newBoardName.trim());
      setIsModalOpen(false);
      navigate(`/board/${newId}`);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">Overview</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg">Here's what's happening with your projects today.</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="btn btn-primary px-5 py-2.5 shadow-primary-500/30 shadow-lg">
          <FolderKanban className="h-5 w-5 mr-2" />
          Create New Board
        </button>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Boards" 
          value={boards.length} 
          icon={FolderKanban} 
          trend="+2 this week"
          color="blue"
        />
        <StatCard 
          title="Active Tasks" 
          value={totalTasks - doneTasks} 
          icon={Activity} 
          trend="12 due soon"
          color="amber"
        />
        <StatCard 
          title="Team Members" 
          value="8" 
          icon={Users} 
          trend="All active"
          color="indigo"
        />
        <StatCard 
          title="Completion Rate" 
          value={`${progressPercentage}%`} 
          icon={TrendingUp} 
          trend="+5.2% vs last week"
          color="emerald"
        />
      </div>

      <div className="pt-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Active Boards</h2>
          <button className="text-sm font-semibold text-primary-600 hover:text-primary-700 dark:text-primary-400 flex items-center group">
            View All
            <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {boards.map((board, i) => (
            <Link 
              key={board.id} 
              to={`/board/${board.id}`}
              className="group card p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
            >
              {/* Decorative gradient blob */}
              <div className="absolute -right-10 -top-10 w-32 h-32 bg-gradient-to-br from-primary-500/10 to-purple-500/10 rounded-full blur-2xl group-hover:bg-primary-500/20 transition-all duration-500"></div>

              <div className="flex items-start justify-between mb-4 relative">
                <div className={cn(
                  "p-3 rounded-xl",
                  i % 3 === 0 ? "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400" :
                  i % 3 === 1 ? "bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400" :
                  "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400"
                )}>
                  <FolderKanban className="h-6 w-6" />
                </div>
              </div>
              
              <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                {board.title}
              </h3>
              
              <div className="space-y-3 mt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500 font-medium">Progress</span>
                  <span className="text-slate-700 dark:text-slate-200 font-bold">
                    {Math.round(Math.random() * 40 + 30)}%
                  </span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
                  <div className="bg-gradient-to-r from-primary-500 to-indigo-500 h-2 rounded-full" style={{ width: `${Math.round(Math.random() * 40 + 30)}%` }}></div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 dark:border-slate-800/60 pt-4">
                <div className="flex -space-x-2">
                  <div className="h-8 w-8 rounded-full border-2 border-white dark:border-slate-900 bg-slate-200"></div>
                  <div className="h-8 w-8 rounded-full border-2 border-white dark:border-slate-900 bg-slate-300"></div>
                  <div className="h-8 w-8 rounded-full border-2 border-white dark:border-slate-900 bg-slate-100 flex items-center justify-center text-xs font-medium text-slate-600">+2</div>
                </div>
                <span className="text-sm font-medium text-slate-500 dark:text-slate-400 flex items-center">
                  <Clock className="h-4 w-4 mr-1.5" />
                  Updated 2h ago
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Board">
        <form onSubmit={handleCreateBoard}>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Board Name</label>
          <input 
            type="text" 
            autoFocus
            className="input-field mb-6" 
            placeholder="e.g., Q3 Marketing Campaign"
            value={newBoardName}
            onChange={(e) => setNewBoardName(e.target.value)}
          />
          <div className="flex justify-end gap-3">
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-outline px-4 py-2">Cancel</button>
            <button type="submit" className="btn btn-primary px-4 py-2" disabled={!newBoardName.trim()}>Create Board</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, trend, color }) {
  const colorMap = {
    blue: "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
    amber: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
    emerald: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
    indigo: "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400",
  };

  return (
    <div className="card p-6 flex flex-col justify-between h-40 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{title}</p>
        <div className={cn("p-2.5 rounded-lg", colorMap[color])}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <div>
        <p className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">{value}</p>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">{trend}</p>
      </div>
    </div>
  );
}
