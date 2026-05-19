export const initialTaskState = {
  boards: [
    {
      id: 'board-1',
      title: 'Main Project',
      columns: [
        { id: 'col-todo', title: 'To Do', taskIds: ['task-1', 'task-2'] },
        { id: 'col-in-progress', title: 'In Progress', taskIds: ['task-3'] },
        { id: 'col-done', title: 'Done', taskIds: [] },
      ],
    }
  ],
  tasks: {
    'task-1': { id: 'task-1', title: 'Setup Repository', description: 'Create Vite React app', priority: 'high', status: 'todo' },
    'task-2': { id: 'task-2', title: 'Design Database', description: 'Plan the Firebase schema', priority: 'medium', status: 'todo' },
    'task-3': { id: 'task-3', title: 'Auth Components', description: 'Build login and signup pages', priority: 'high', status: 'in-progress' },
  },
  activeBoardId: 'board-1',
  loading: false,
  error: null,
};

export function taskReducer(state, action) {
  switch (action.type) {
    case 'ADD_TASK': {
      const { boardId, columnId, task } = action.payload;
      const newTasks = { ...state.tasks, [task.id]: task };
      const newBoards = state.boards.map(board => {
        if (board.id !== boardId) return board;
        const newColumns = board.columns.map(col => {
          if (col.id !== columnId) return col;
          return { ...col, taskIds: [...col.taskIds, task.id] };
        });
        return { ...board, columns: newColumns };
      });
      return { ...state, tasks: newTasks, boards: newBoards };
    }
    case 'MOVE_TASK': {
      const { sourceColId, destColId, sourceIndex, destIndex, taskId } = action.payload;
      const activeBoard = state.boards.find(b => b.id === state.activeBoardId);
      const newColumns = [...activeBoard.columns];
      
      const sourceColIdx = newColumns.findIndex(c => c.id === sourceColId);
      const destColIdx = newColumns.findIndex(c => c.id === destColId);
      
      const sourceTaskIds = Array.from(newColumns[sourceColIdx].taskIds);
      sourceTaskIds.splice(sourceIndex, 1);
      
      if (sourceColId === destColId) {
        sourceTaskIds.splice(destIndex, 0, taskId);
        newColumns[sourceColIdx] = { ...newColumns[sourceColIdx], taskIds: sourceTaskIds };
      } else {
        const destTaskIds = Array.from(newColumns[destColIdx].taskIds);
        destTaskIds.splice(destIndex, 0, taskId);
        newColumns[sourceColIdx] = { ...newColumns[sourceColIdx], taskIds: sourceTaskIds };
        newColumns[destColIdx] = { ...newColumns[destColIdx], taskIds: destTaskIds };
      }

      const newBoards = state.boards.map(b => 
        b.id === state.activeBoardId ? { ...b, columns: newColumns } : b
      );

      return { ...state, boards: newBoards };
    }
    case 'DELETE_TASK': {
      const { taskId } = action.payload;
      const newTasks = { ...state.tasks };
      delete newTasks[taskId];
      
      const newBoards = state.boards.map(board => ({
        ...board,
        columns: board.columns.map(col => ({
          ...col,
          taskIds: col.taskIds.filter(id => id !== taskId)
        }))
      }));

      return { ...state, tasks: newTasks, boards: newBoards };
    }
    case 'SET_ACTIVE_BOARD':
      return { ...state, activeBoardId: action.payload };
    case 'ADD_BOARD': {
      const { board } = action.payload;
      return { ...state, boards: [...state.boards, board] };
    }
    case 'ADD_COLUMN': {
      const { boardId, column } = action.payload;
      const newBoards = state.boards.map(b => 
        b.id === boardId ? { ...b, columns: [...b.columns, column] } : b
      );
      return { ...state, boards: newBoards };
    }
    default:
      return state;
  }
}
