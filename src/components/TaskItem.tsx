/**
 * Task Item Component
 * Displays a single task with all its details
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Task, TaskPriority, TaskStatus } from '../types';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onPress: (task: Task) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onToggle,
  onDelete,
  onPress,
}) => {
  const priorityColors = {
    [TaskPriority.HIGH]: '#FF3B30',
    [TaskPriority.MEDIUM]: '#FF9500',
    [TaskPriority.LOW]: '#34C759',
  };

  const isOverdue = new Date(task.deadline) < new Date() && task.status === TaskStatus.PENDING;
  const daysUntilDeadline = Math.ceil(
    (new Date(task.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
  );

  const handleDelete = () => {
    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => onDelete(task.id) },
      ]
    );
  };

  return (
    <TouchableOpacity
      style={[
        styles.container,
        task.status === TaskStatus.COMPLETED && styles.completedContainer,
      ]}
      onPress={() => onPress(task)}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.titleRow}>
            <View
              style={[
                styles.priorityIndicator,
                { backgroundColor: priorityColors[task.priority] },
              ]}
            />
            <Text
              style={[
                styles.title,
                task.status === TaskStatus.COMPLETED && styles.completedText,
              ]}
              numberOfLines={1}
            >
              {task.title}
            </Text>
          </View>
          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.checkButton}
              onPress={() => onToggle(task.id)}
            >
              <View
                style={[
                  styles.checkbox,
                  task.status === TaskStatus.COMPLETED && styles.checkboxCompleted,
                ]}
              >
                {task.status === TaskStatus.COMPLETED && (
                  <Text style={styles.checkmark}>✓</Text>
                )}
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={handleDelete}
            >
              <Text style={styles.deleteText}>🗑️</Text>
            </TouchableOpacity>
          </View>
        </View>

        {task.description ? (
          <Text
            style={[
              styles.description,
              task.status === TaskStatus.COMPLETED && styles.completedText,
            ]}
            numberOfLines={2}
          >
            {task.description}
          </Text>
        ) : null}

        <View style={styles.footer}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              {task.priority.toUpperCase()}
            </Text>
          </View>
          
          <Text
            style={[
              styles.deadline,
              isOverdue && styles.overdueText,
            ]}
          >
            {isOverdue
              ? '⚠️ OVERDUE'
              : daysUntilDeadline === 0
              ? '📅 Today'
              : daysUntilDeadline === 1
              ? '📅 Tomorrow'
              : `📅 ${daysUntilDeadline} days`}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  completedContainer: {
    opacity: 0.7,
    backgroundColor: '#f9f9f9',
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  priorityIndicator: {
    width: 4,
    height: 20,
    borderRadius: 2,
    marginRight: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginLeft: 16,
    marginBottom: 12,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkButton: {
    marginRight: 8,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxCompleted: {
    backgroundColor: '#007AFF',
  },
  checkmark: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  deleteButton: {
    padding: 4,
  },
  deleteText: {
    fontSize: 18,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginLeft: 16,
  },
  badge: {
    backgroundColor: '#e0e0e0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#666',
  },
  deadline: {
    fontSize: 12,
    color: '#666',
  },
  overdueText: {
    color: '#FF3B30',
    fontWeight: '600',
  },
});

export default TaskItem;
