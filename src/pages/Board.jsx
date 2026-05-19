import { useParams } from 'react-router-dom';
import { useTasks } from '../contexts/TaskContext';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { useState } from 'react';
import Column from '../components/features/Column';
import TaskCard from '../components/features/TaskCard';
import Modal from '../components/common/Modal';
import { Users, Filter, Settings2, Share2, Plus } from 'lucide-react';

export default function Board() {
  const { id } = useParams();
  const { boards, tasks, moveTask, addColumn } = useTasks();
  const [activeId, setActiveId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newColumnName, setNewColumnName] = useState('');

  const board = boards.find(b => b.id === id) || boards[0];

  const handleAddColumn = (e) => {
    e.preventDefault();
    if (newColumnName.trim()) {
      addColumn(board.id, newColumnName.trim());
      setIsModalOpen(false);
      setNewColumnName('');
    }
  };

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  const handleDragOver = () => {
    // Cross-column handled in end
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    let sourceColId = null;
    let destColId = null;
    let sourceIndex = -1;
    let destIndex = -1;

    for (const col of board.columns) {
      if (col.taskIds.includes(active.id)) {
        sourceColId = col.id;
        sourceIndex = col.taskIds.indexOf(active.id);
      }
      if (over.id === col.id) {
        destColId = col.id;
        destIndex = col.taskIds.length;
      }
      if (col.taskIds.includes(over.id)) {
        destColId = col.id;
        destIndex = col.taskIds.indexOf(over.id);
      }
    }

    if (sourceColId && destColId && (sourceColId !== destColId || sourceIndex !== destIndex)) {
      moveTask(sourceColId, destColId, sourceIndex, destIndex, active.id);
    }
  };

  if (!board) return <div>Board not found</div>;

  const activeTask = activeId ? tasks[activeId] : null;

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col animate-fade-in relative z-0">
      <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">{board.title}</h1>
            <span className="px-2.5 py-1 rounded-full bg-primary-100 text-primary-700 dark:bg-primary-500/10 dark:text-primary-400 text-xs font-bold uppercase tracking-wider">
              Active
            </span>
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Manage tasks, deadlines, and team members</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex -space-x-2 mr-4">
            <div className="h-8 w-8 rounded-full border-2 border-white dark:border-slate-900 bg-gradient-to-tr from-blue-400 to-indigo-500 cursor-pointer hover:-translate-y-1 transition-transform"></div>
            <div className="h-8 w-8 rounded-full border-2 border-white dark:border-slate-900 bg-gradient-to-tr from-emerald-400 to-teal-500 cursor-pointer hover:-translate-y-1 transition-transform"></div>
            <div className="h-8 w-8 rounded-full border-2 border-white dark:border-slate-900 bg-slate-100 flex items-center justify-center text-xs font-medium text-slate-600 cursor-pointer hover:-translate-y-1 transition-transform">
              <Plus className="h-4 w-4" />
            </div>
          </div>

          <button className="btn btn-outline px-3 py-2 bg-white/50 dark:bg-slate-900/50">
            <Filter className="h-4 w-4 mr-2 text-slate-500" />
            Filter
          </button>
          <button className="btn btn-outline px-3 py-2 bg-white/50 dark:bg-slate-900/50">
            <Share2 className="h-4 w-4 mr-2 text-slate-500" />
            Share
          </button>
          <button className="btn btn-primary px-4 py-2 shadow-lg shadow-primary-500/20">
            <Settings2 className="h-4 w-4 mr-2" />
            Board Settings
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-x-auto pb-6 scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-600">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <div className="flex gap-6 h-full items-start px-1">
            {board.columns.map((column) => (
              <Column
                key={column.id}
                column={column}
                boardId={board.id}
                tasks={column.taskIds.map(taskId => tasks[taskId]).filter(Boolean)}
              />
            ))}
            
            {/* Add new column button */}
            <button onClick={() => setIsModalOpen(true)} className="flex items-center justify-center gap-2 w-[320px] shrink-0 h-16 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-primary-400 hover:text-primary-600 dark:hover:border-primary-500 dark:hover:text-primary-400 hover:bg-primary-50/50 dark:hover:bg-primary-900/10 transition-all font-medium">
              <Plus className="h-5 w-5" />
              Add Column
            </button>
          </div>

          <DragOverlay>
            {activeTask ? <TaskCard task={activeTask} /> : null}
          </DragOverlay>
        </DndContext>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Column">
        <form onSubmit={handleAddColumn}>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Column Name</label>
          <input 
            type="text" 
            autoFocus
            className="input-field mb-6" 
            placeholder="e.g., In Progress"
            value={newColumnName}
            onChange={(e) => setNewColumnName(e.target.value)}
          />
          <div className="flex justify-end gap-3">
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-outline px-4 py-2">Cancel</button>
            <button type="submit" className="btn btn-primary px-4 py-2" disabled={!newColumnName.trim()}>Add Column</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
