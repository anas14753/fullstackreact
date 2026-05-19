import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { cn } from '../../utils/cn';
import { GripVertical, Clock, MessageSquare, Paperclip } from 'lucide-react';
import { format } from 'date-fns';

export default function TaskCard({ task }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const priorityConfig = {
    high: { color: 'bg-rose-500', bg: 'bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400' },
    medium: { color: 'bg-amber-500', bg: 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400' },
    low: { color: 'bg-emerald-500', bg: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' },
  };

  const pConfig = priorityConfig[task.priority] || priorityConfig.low;
  
  // Fake data for visual richness
  const commentCount = Math.floor(Math.random() * 5);
  const attachmentCount = Math.floor(Math.random() * 3);
  const dueDate = new Date(Date.now() + Math.random() * 10000000000);

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "group relative rounded-xl border border-slate-200/60 bg-white shadow-sm dark:border-slate-800/60 dark:bg-slate-900",
        "hover:shadow-md hover:border-primary-300 dark:hover:border-primary-700/50 transition-all duration-200 cursor-default",
        isDragging && "opacity-60 shadow-xl scale-105 border-primary-500 z-50"
      )}
    >
      {/* Priority Indicator Stripe */}
      <div className={cn("absolute left-0 top-4 bottom-4 w-1 rounded-r-full", pConfig.color)}></div>

      <div className="p-4 pl-5">
        <div className="flex justify-between items-start gap-2 mb-2">
          <div className={cn("text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full", pConfig.bg)}>
            {task.priority || 'low'}
          </div>
          
          <button 
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 cursor-grab active:cursor-grabbing p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            {...attributes}
            {...listeners}
          >
            <GripVertical className="h-4 w-4" />
          </button>
        </div>

        <h4 className="font-semibold text-slate-900 dark:text-slate-100 leading-snug mb-1.5">{task.title}</h4>
        
        <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-4">
          {task.description}
        </p>

        <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-100 dark:border-slate-800/50">
          <div className="flex items-center gap-3 text-xs font-medium text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
              <Clock className="h-3.5 w-3.5" />
              <span>{format(dueDate, 'MMM d')}</span>
            </div>
            
            {commentCount > 0 && (
              <div className="flex items-center gap-1 hover:text-primary-600 transition-colors cursor-pointer">
                <MessageSquare className="h-3.5 w-3.5" />
                <span>{commentCount}</span>
              </div>
            )}
            
            {attachmentCount > 0 && (
              <div className="flex items-center gap-1 hover:text-primary-600 transition-colors cursor-pointer">
                <Paperclip className="h-3 w-3" />
                <span>{attachmentCount}</span>
              </div>
            )}
          </div>

          <div className="flex -space-x-2">
            <div className="h-6 w-6 rounded-full border-2 border-white dark:border-slate-900 bg-gradient-to-br from-blue-400 to-indigo-500"></div>
            {Math.random() > 0.5 && <div className="h-6 w-6 rounded-full border-2 border-white dark:border-slate-900 bg-gradient-to-br from-emerald-400 to-teal-500"></div>}
          </div>
        </div>
      </div>
    </div>
  );
}
