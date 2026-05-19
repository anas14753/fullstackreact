import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import TaskCard from './TaskCard';
import { Plus, MoreHorizontal } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useTasks } from '../../contexts/TaskContext';
import { useState } from 'react';
import Modal from '../../components/common/Modal';

export default function Column({ column, tasks, boardId }) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });
  
  const { addTask } = useTasks();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTaskName, setNewTaskName] = useState('');

  const handleAddTask = (e) => {
    e.preventDefault();
    if (newTaskName.trim()) {
      const newTask = {
        id: 'task-' + Date.now(),
        title: newTaskName.trim(),
        description: '',
        priority: 'medium',
        status: column.id
      };
      addTask(boardId, column.id, newTask);
      setIsModalOpen(false);
      setNewTaskName('');
    }
  };

  return (
    <div 
      className={cn(
        "flex flex-col bg-slate-100/50 dark:bg-slate-800/20 backdrop-blur-sm rounded-2xl w-[320px] shrink-0 max-h-full border transition-colors duration-300",
        isOver ? "border-primary-400/50 bg-primary-50/50 dark:bg-primary-900/10 dark:border-primary-500/30" : "border-slate-200/50 dark:border-slate-700/30"
      )}
    >
      <div className="p-4 pb-2 flex items-center justify-between shrink-0 group">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-slate-800 dark:text-slate-100">{column.title}</h3>
          <span className="bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs py-0.5 px-2 rounded-full font-medium">
            {tasks.length}
          </span>
        </div>
        
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={() => setIsModalOpen(true)} className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 rounded transition-colors">
            <Plus className="h-4 w-4" />
          </button>
          <button className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 rounded transition-colors">
            <MoreHorizontal className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div 
        ref={setNodeRef} 
        className="flex-1 overflow-y-auto overflow-x-hidden p-3 pt-2 space-y-3 min-h-[200px] scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-600"
      >
        <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </SortableContext>
      </div>
      
      <div className="p-3 pt-0 shrink-0">
        <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 w-full py-2 px-3 text-sm font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 rounded-lg transition-colors group">
          <Plus className="h-4 w-4 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300" />
          Add a card
        </button>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Task">
        <form onSubmit={handleAddTask}>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Task Title</label>
          <input 
            type="text" 
            autoFocus
            className="input-field mb-6" 
            placeholder="e.g., Update landing page copy"
            value={newTaskName}
            onChange={(e) => setNewTaskName(e.target.value)}
          />
          <div className="flex justify-end gap-3">
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-outline px-4 py-2">Cancel</button>
            <button type="submit" className="btn btn-primary px-4 py-2" disabled={!newTaskName.trim()}>Add Task</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
