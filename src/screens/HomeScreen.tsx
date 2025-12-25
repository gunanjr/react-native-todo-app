/**
 * Home Screen
 * Main task list screen with sorting and filtering
 */

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  Modal,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import {
  toggleTaskStatus,
  deleteTask,
  setSortBy,
  setFilterBy,
  setTasks,
} from '../store/tasksSlice';
import { selectFilteredAndSortedTasks } from '../store/tasksSlice';
import { logout } from '../store/authSlice';
import { logoutUser } from '../utils/authService';
import { loadTasks, saveTasks } from '../store';
import TaskItem from '../components/TaskItem';
import { SortOption, FilterOption, Task } from '../types';

interface HomeScreenProps {
  navigation: any;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const tasks = useSelector(selectFilteredAndSortedTasks);
  const sortBy = useSelector((state: RootState) => state.tasks.sortBy);
  const filterBy = useSelector((state: RootState) => state.tasks.filterBy);
  const [sortModalVisible, setSortModalVisible] = useState(false);
  const [filterModalVisible, setFilterModalVisible] = useState(false);

  // Load tasks on mount
  useEffect(() => {
    loadTasksFromStorage();
  }, []);

  // Save tasks whenever they change
  const allTasks = useSelector((state: RootState) => state.tasks.tasks);
  useEffect(() => {
    saveTasks(allTasks);
  }, [allTasks]);

  const loadTasksFromStorage = async () => {
    const storedTasks = await loadTasks();
    const userTasks = storedTasks.filter((task: Task) => task.userId === user?.uid);
    dispatch(setTasks(userTasks));
  };

  const handleToggleTask = (id: string) => {
    dispatch(toggleTaskStatus(id));
  };

  const handleDeleteTask = (id: string) => {
    dispatch(deleteTask(id));
  };

  const handleTaskPress = (task: Task) => {
    navigation.navigate('TaskDetail', { task });
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await logoutUser();
          dispatch(logout());
        },
      },
    ]);
  };

  const renderSortOption = (option: SortOption, label: string) => (
    <TouchableOpacity
      style={[
        styles.modalOption,
        sortBy === option && styles.modalOptionSelected,
      ]}
      onPress={() => {
        dispatch(setSortBy(option));
        setSortModalVisible(false);
      }}
    >
      <Text
        style={[
          styles.modalOptionText,
          sortBy === option && styles.modalOptionTextSelected,
        ]}
      >
        {label}
      </Text>
      {sortBy === option && <Text style={styles.checkmark}>✓</Text>}
    </TouchableOpacity>
  );

  const renderFilterOption = (option: FilterOption, label: string) => (
    <TouchableOpacity
      style={[
        styles.modalOption,
        filterBy === option && styles.modalOptionSelected,
      ]}
      onPress={() => {
        dispatch(setFilterBy(option));
        setFilterModalVisible(false);
      }}
    >
      <Text
        style={[
          styles.modalOptionText,
          filterBy === option && styles.modalOptionTextSelected,
        ]}
      >
        {label}
      </Text>
      {filterBy === option && <Text style={styles.checkmark}>✓</Text>}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello,</Text>
          <Text style={styles.email}>{user?.email}</Text>
        </View>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity
          style={styles.controlButton}
          onPress={() => setSortModalVisible(true)}
        >
          <Text style={styles.controlButtonText}>Sort 🔽</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.controlButton}
          onPress={() => setFilterModalVisible(true)}
        >
          <Text style={styles.controlButtonText}>Filter 🔍</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onToggle={handleToggleTask}
            onDelete={handleDeleteTask}
            onPress={handleTaskPress}
          />
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No tasks yet!</Text>
            <Text style={styles.emptySubtext}>
              Tap the + button to create your first task
            </Text>
          </View>
        }
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddTask')}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      {/* Sort Modal */}
      <Modal
        visible={sortModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setSortModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setSortModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Sort By</Text>
            {renderSortOption(SortOption.SMART, '🎯 Smart (Recommended)')}
            {renderSortOption(SortOption.DEADLINE_ASC, '📅 Deadline (Nearest)')}
            {renderSortOption(SortOption.DEADLINE_DESC, '📅 Deadline (Farthest)')}
            {renderSortOption(SortOption.PRIORITY, '⚡ Priority')}
            {renderSortOption(SortOption.DATE_ASC, '🕒 Date (Oldest)')}
            {renderSortOption(SortOption.DATE_DESC, '🕒 Date (Newest)')}
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Filter Modal */}
      <Modal
        visible={filterModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setFilterModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setFilterModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Filter By</Text>
            {renderFilterOption(FilterOption.ALL, 'All Tasks')}
            {renderFilterOption(FilterOption.PENDING, 'Pending')}
            {renderFilterOption(FilterOption.COMPLETED, 'Completed')}
            {renderFilterOption(FilterOption.HIGH_PRIORITY, 'High Priority')}
            {renderFilterOption(FilterOption.MEDIUM_PRIORITY, 'Medium Priority')}
            {renderFilterOption(FilterOption.LOW_PRIORITY, 'Low Priority')}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#fff',
  },
  greeting: {
    fontSize: 16,
    color: '#666',
  },
  email: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  logoutButton: {
    padding: 8,
  },
  logoutText: {
    color: '#FF3B30',
    fontSize: 16,
    fontWeight: '600',
  },
  controls: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  controlButton: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  controlButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  listContent: {
    padding: 16,
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 100,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#999',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#ccc',
    marginTop: 8,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  fabText: {
    fontSize: 32,
    color: '#fff',
    fontWeight: '300',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    maxHeight: '70%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  modalOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  modalOptionSelected: {
    backgroundColor: '#E5F1FF',
  },
  modalOptionText: {
    fontSize: 16,
    color: '#333',
  },
  modalOptionTextSelected: {
    color: '#007AFF',
    fontWeight: '600',
  },
  checkmark: {
    fontSize: 18,
    color: '#007AFF',
  },
});

export default HomeScreen;
