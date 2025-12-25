/**
 * Utility functions for sorting tasks with a smart algorithm
 */

import { Task, TaskPriority, SortOption } from '../types';

// Priority weights for smart sorting
const PRIORITY_WEIGHTS = {
  [TaskPriority.HIGH]: 3,
  [TaskPriority.MEDIUM]: 2,
  [TaskPriority.LOW]: 1,
};

/**
 * Smart sorting algorithm that considers:
 * - Deadline proximity (30% weight)
 * - Priority level (40% weight)
 * - Creation time (30% weight)
 */
export const calculateTaskScore = (task: Task): number => {
  const now = Date.now();
  const deadline = new Date(task.deadline).getTime();
  const created = new Date(task.createdAt).getTime();
  
  // Deadline urgency (closer deadline = higher score)
  const deadlineDiff = deadline - now;
  const daysUntilDeadline = deadlineDiff / (1000 * 60 * 60 * 24);
  let deadlineScore = 0;
  
  if (daysUntilDeadline < 0) {
    deadlineScore = 100; // Overdue - highest priority
  } else if (daysUntilDeadline < 1) {
    deadlineScore = 90;
  } else if (daysUntilDeadline < 3) {
    deadlineScore = 70;
  } else if (daysUntilDeadline < 7) {
    deadlineScore = 50;
  } else {
    deadlineScore = Math.max(0, 30 - daysUntilDeadline);
  }
  
  // Priority score
  const priorityScore = PRIORITY_WEIGHTS[task.priority] * 30;
  
  // Age score (older tasks get slight boost)
  const ageInDays = (now - created) / (1000 * 60 * 60 * 24);
  const ageScore = Math.min(ageInDays * 2, 20);
  
  // Combined score
  return deadlineScore * 0.4 + priorityScore * 0.4 + ageScore * 0.2;
};

/**
 * Sort tasks based on the selected option
 */
export const sortTasks = (tasks: Task[], sortBy: SortOption): Task[] => {
  const tasksCopy = [...tasks];
  
  switch (sortBy) {
    case SortOption.DATE_ASC:
      return tasksCopy.sort((a, b) => 
        new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime()
      );
      
    case SortOption.DATE_DESC:
      return tasksCopy.sort((a, b) => 
        new Date(b.dateTime).getTime() - new Date(a.dateTime).getTime()
      );
      
    case SortOption.DEADLINE_ASC:
      return tasksCopy.sort((a, b) => 
        new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
      );
      
    case SortOption.DEADLINE_DESC:
      return tasksCopy.sort((a, b) => 
        new Date(b.deadline).getTime() - new Date(a.deadline).getTime()
      );
      
    case SortOption.PRIORITY:
      return tasksCopy.sort((a, b) => {
        const priorityOrder = {
          [TaskPriority.HIGH]: 0,
          [TaskPriority.MEDIUM]: 1,
          [TaskPriority.LOW]: 2,
        };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      });
      
    case SortOption.SMART:
      return tasksCopy.sort((a, b) => {
        // Don't sort completed tasks to the top
        if (a.status === 'completed' && b.status !== 'completed') return 1;
        if (a.status !== 'completed' && b.status === 'completed') return -1;
        
        return calculateTaskScore(b) - calculateTaskScore(a);
      });
      
    default:
      return tasksCopy;
  }
};
