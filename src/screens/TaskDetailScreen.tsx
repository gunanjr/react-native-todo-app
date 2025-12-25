/**
 * Task Detail Screen
 * Displays full details of a selected task
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Task, TaskPriority, TaskStatus } from '../types';

interface TaskDetailScreenProps {
  route: any;
  navigation: any;
}

const TaskDetailScreen: React.FC<TaskDetailScreenProps> = ({
  route,
  navigation,
}) => {
  const { task } = route.params as { task: Task };

  const priorityColors = {
    [TaskPriority.HIGH]: '#FF3B30',
    [TaskPriority.MEDIUM]: '#FF9500',
    [TaskPriority.LOW]: '#34C759',
  };

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const isOverdue =
    new Date(task.deadline) < new Date() && task.status === TaskStatus.PENDING;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>
            {task.status === TaskStatus.COMPLETED ? '✓ Completed' : '○ Pending'}
          </Text>
        </View>

        <View
          style={[
            styles.priorityBanner,
            { backgroundColor: priorityColors[task.priority] },
          ]}
        >
          <Text style={styles.priorityBannerText}>
            {task.priority.toUpperCase()} PRIORITY
          </Text>
        </View>

        <Text style={styles.title}>{task.title}</Text>

        {task.description ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>{task.description}</Text>
          </View>
        ) : null}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Start Date & Time</Text>
          <Text style={styles.dateText}>📅 {formatDateTime(task.dateTime)}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Deadline</Text>
          <Text style={[styles.dateText, isOverdue && styles.overdueText]}>
            {isOverdue ? '⚠️ ' : '📅 '}
            {formatDateTime(task.deadline)}
            {isOverdue && ' (OVERDUE)'}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Created</Text>
          <Text style={styles.dateText}>
            🕒 {formatDateTime(task.createdAt)}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>Back to Tasks</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 20,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 16,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  priorityBanner: {
    padding: 12,
    borderRadius: 12,
    marginBottom: 20,
    alignItems: 'center',
  },
  priorityBannerText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 24,
  },
  section: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#999',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  description: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
  },
  dateText: {
    fontSize: 16,
    color: '#333',
  },
  overdueText: {
    color: '#FF3B30',
    fontWeight: '600',
  },
  backButton: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 40,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default TaskDetailScreen;
