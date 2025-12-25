/**
 * Redux slice for tasks state management
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TasksState, Task, SortOption, FilterOption, TaskStatus } from '../types';
import { sortTasks } from '../utils/taskSorting';

const initialState: TasksState = {
  tasks: [],
  loading: false,
  error: null,
  sortBy: SortOption.SMART,
  filterBy: FilterOption.ALL,
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    addTask: (state, action: PayloadAction<Task>) => {
      state.tasks.push(action.payload);
    },
    updateTask: (state, action: PayloadAction<Task>) => {
      const index = state.tasks.findIndex(task => task.id === action.payload.id);
      if (index !== -1) {
        state.tasks[index] = action.payload;
      }
    },
    deleteTask: (state, action: PayloadAction<string>) => {
      state.tasks = state.tasks.filter(task => task.id !== action.payload);
    },
    toggleTaskStatus: (state, action: PayloadAction<string>) => {
      const task = state.tasks.find(task => task.id === action.payload);
      if (task) {
        task.status = task.status === TaskStatus.COMPLETED 
          ? TaskStatus.PENDING 
          : TaskStatus.COMPLETED;
      }
    },
    setTasks: (state, action: PayloadAction<Task[]>) => {
      state.tasks = action.payload;
      state.loading = false;
    },
    setSortBy: (state, action: PayloadAction<SortOption>) => {
      state.sortBy = action.payload;
    },
    setFilterBy: (state, action: PayloadAction<FilterOption>) => {
      state.filterBy = action.payload;
    },
    clearTasks: (state) => {
      state.tasks = [];
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const {
  setLoading,
  addTask,
  updateTask,
  deleteTask,
  toggleTaskStatus,
  setTasks,
  setSortBy,
  setFilterBy,
  clearTasks,
  setError,
} = tasksSlice.actions;

export default tasksSlice.reducer;

/**
 * Selectors with sorting and filtering logic
 */
export const selectFilteredAndSortedTasks = (state: { tasks: TasksState }) => {
  let filteredTasks = [...state.tasks.tasks];
  
  // Apply filters
  switch (state.tasks.filterBy) {
    case FilterOption.PENDING:
      filteredTasks = filteredTasks.filter(task => task.status === TaskStatus.PENDING);
      break;
    case FilterOption.COMPLETED:
      filteredTasks = filteredTasks.filter(task => task.status === TaskStatus.COMPLETED);
      break;
    case FilterOption.HIGH_PRIORITY:
      filteredTasks = filteredTasks.filter(task => task.priority === 'high');
      break;
    case FilterOption.MEDIUM_PRIORITY:
      filteredTasks = filteredTasks.filter(task => task.priority === 'medium');
      break;
    case FilterOption.LOW_PRIORITY:
      filteredTasks = filteredTasks.filter(task => task.priority === 'low');
      break;
    default:
      break;
  }
  
  // Apply sorting
  return sortTasks(filteredTasks, state.tasks.sortBy);
};
