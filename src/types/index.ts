/**
 * Type definitions for the Todo App
 */

export enum TaskPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
}

export enum TaskStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
}

export interface Task {
  id: string;
  title: string;
  description: string;
  dateTime: string; // ISO string
  deadline: string; // ISO string
  priority: TaskPriority;
  status: TaskStatus;
  userId: string;
  createdAt: string;
}

export interface User {
  uid: string;
  email: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export interface TasksState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  sortBy: SortOption;
  filterBy: FilterOption;
}

export enum SortOption {
  DATE_ASC = 'date_asc',
  DATE_DESC = 'date_desc',
  DEADLINE_ASC = 'deadline_asc',
  DEADLINE_DESC = 'deadline_desc',
  PRIORITY = 'priority',
  SMART = 'smart', // Mix algorithm considering deadline, priority, and time
}

export enum FilterOption {
  ALL = 'all',
  PENDING = 'pending',
  COMPLETED = 'completed',
  HIGH_PRIORITY = 'high_priority',
  MEDIUM_PRIORITY = 'medium_priority',
  LOW_PRIORITY = 'low_priority',
}
