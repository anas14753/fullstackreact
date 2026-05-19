import { createContext, useContext, useReducer, useEffect } from 'react';
import { taskReducer, initialTaskState } from '../reducers/taskReducer';

const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [state, dispatch] = useReducer(taskReducer, initialTaskState);

  // Load from local storage
  useEffect(() => {
    const stored = localStorage.getItem('taskBoardState');
    if (stored) {
      // Uncomment to hydrate state
      // dispatch({ type: 'HYDRATE', payload: JSON.parse(stored) });
    }
  }, []);

  // Save to local storage
  useEffect(() => {
    localStorage.setItem('taskBoardState', JSON.stringify(state));
  }, [state]);

  const moveTask = (sourceColId, destColId, sourceIndex, destIndex, taskId) => {
    dispatch({
      type: 'MOVE_TASK',
      payload: { sourceColId, destColId, sourceIndex, destIndex, taskId }
    });
  };

  const addTask = (boardId, columnId, task) => {
    dispatch({ type: 'ADD_TASK', payload: { boardId, columnId, task } });
  };

  const addBoard = (title) => {
    const id = 'board-' + Date.now();
    const board = { id, title, columns: [] };
    dispatch({ type: 'ADD_BOARD', payload: { board } });
    return id;
  };

  const addColumn = (boardId, title) => {
    const id = 'col-' + Date.now();
    const column = { id, title, taskIds: [] };
    dispatch({ type: 'ADD_COLUMN', payload: { boardId, column } });
  };

  const deleteTask = (taskId) => {
    dispatch({ type: 'DELETE_TASK', payload: { taskId } });
  };

  return (
    <TaskContext.Provider value={{ ...state, dispatch, moveTask, addTask, deleteTask, addBoard, addColumn }}>
      {children}
    </TaskContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) throw new Error("useTasks must be used within TaskProvider");
  return context;
};
