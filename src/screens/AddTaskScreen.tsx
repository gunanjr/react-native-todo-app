/**
 * Add Task Screen
 * Allows users to create a new task with all required fields
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Platform,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import DateTimePicker from '@react-native-community/datetimepicker';
import { addTask } from '../store/tasksSlice';
import { TaskPriority, TaskStatus, Task } from '../types';
import { RootState } from '../store';
import { validateTaskTitle, validateDeadline } from '../utils/validation';

interface AddTaskScreenProps {
  navigation: any;
}

const AddTaskScreen: React.FC<AddTaskScreenProps> = ({ navigation }) => {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<TaskPriority>(TaskPriority.MEDIUM);
  const [dateTime, setDateTime] = useState(new Date());
  const [deadline, setDeadline] = useState(
    new Date(Date.now() + 24 * 60 * 60 * 1000)
  ); // Default to tomorrow
  
  const [showDateTimePicker, setShowDateTimePicker] = useState(false);
  const [showDeadlinePicker, setShowDeadlinePicker] = useState(false);
  const [dateTimeMode, setDateTimeMode] = useState<'date' | 'time'>('date');

  const handleAddTask = () => {
    // Validation
    if (!validateTaskTitle(title)) {
      Alert.alert('Error', 'Please enter a task title');
      return;
    }

    if (!validateDeadline(deadline.toISOString(), dateTime.toISOString())) {
      Alert.alert('Error', 'Deadline must be after the start date/time');
      return;
    }

    const newTask: Task = {
      id: `task_${Date.now()}`,
      title: title.trim(),
      description: description.trim(),
      dateTime: dateTime.toISOString(),
      deadline: deadline.toISOString(),
      priority,
      status: TaskStatus.PENDING,
      userId: user?.uid || '',
      createdAt: new Date().toISOString(),
    };

    dispatch(addTask(newTask));
    Alert.alert('Success', 'Task added successfully!', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  const onDateTimeChange = (event: any, selectedDate?: Date) => {
    if (Platform.OS === 'android') {
      setShowDateTimePicker(false);
    }
    
    if (selectedDate) {
      if (dateTimeMode === 'date') {
        // Update date, keep time
        const newDateTime = new Date(selectedDate);
        newDateTime.setHours(dateTime.getHours());
        newDateTime.setMinutes(dateTime.getMinutes());
        setDateTime(newDateTime);
        
        if (Platform.OS === 'ios') {
          // On iOS, show time picker next
          setDateTimeMode('time');
        }
      } else {
        // Update time, keep date
        const newDateTime = new Date(dateTime);
        newDateTime.setHours(selectedDate.getHours());
        newDateTime.setMinutes(selectedDate.getMinutes());
        setDateTime(newDateTime);
        
        if (Platform.OS === 'android') {
          setShowDateTimePicker(false);
        }
      }
    }
  };

  const onDeadlineChange = (event: any, selectedDate?: Date) => {
    if (Platform.OS === 'android') {
      setShowDeadlinePicker(false);
    }
    
    if (selectedDate) {
      if (dateTimeMode === 'date') {
        const newDeadline = new Date(selectedDate);
        newDeadline.setHours(deadline.getHours());
        newDeadline.setMinutes(deadline.getMinutes());
        setDeadline(newDeadline);
        
        if (Platform.OS === 'ios') {
          setDateTimeMode('time');
        }
      } else {
        const newDeadline = new Date(deadline);
        newDeadline.setHours(selectedDate.getHours());
        newDeadline.setMinutes(selectedDate.getMinutes());
        setDeadline(newDeadline);
        
        if (Platform.OS === 'android') {
          setShowDeadlinePicker(false);
        }
      }
    }
  };

  const showDateTimePickerModal = () => {
    setDateTimeMode('date');
    setShowDateTimePicker(true);
  };

  const showDeadlinePickerModal = () => {
    setDateTimeMode('date');
    setShowDeadlinePicker(true);
  };

  const formatDateTime = (date: Date) => {
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.label}>Task Title *</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter task title"
          placeholderTextColor="#999"
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>Description</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Enter task description"
          placeholderTextColor="#999"
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />

        <Text style={styles.label}>Priority *</Text>
        <View style={styles.priorityContainer}>
          <TouchableOpacity
            style={[
              styles.priorityButton,
              priority === TaskPriority.LOW && styles.priorityButtonLow,
            ]}
            onPress={() => setPriority(TaskPriority.LOW)}
          >
            <Text
              style={[
                styles.priorityText,
                priority === TaskPriority.LOW && styles.priorityTextActive,
              ]}
            >
              Low
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[
              styles.priorityButton,
              priority === TaskPriority.MEDIUM && styles.priorityButtonMedium,
            ]}
            onPress={() => setPriority(TaskPriority.MEDIUM)}
          >
            <Text
              style={[
                styles.priorityText,
                priority === TaskPriority.MEDIUM && styles.priorityTextActive,
              ]}
            >
              Medium
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[
              styles.priorityButton,
              priority === TaskPriority.HIGH && styles.priorityButtonHigh,
            ]}
            onPress={() => setPriority(TaskPriority.HIGH)}
          >
            <Text
              style={[
                styles.priorityText,
                priority === TaskPriority.HIGH && styles.priorityTextActive,
              ]}
            >
              High
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>Start Date & Time *</Text>
        <TouchableOpacity
          style={styles.dateButton}
          onPress={showDateTimePickerModal}
        >
          <Text style={styles.dateButtonText}>{formatDateTime(dateTime)}</Text>
        </TouchableOpacity>

        <Text style={styles.label}>Deadline *</Text>
        <TouchableOpacity
          style={styles.dateButton}
          onPress={showDeadlinePickerModal}
        >
          <Text style={styles.dateButtonText}>{formatDateTime(deadline)}</Text>
        </TouchableOpacity>

        {showDateTimePicker && (
          <DateTimePicker
            value={dateTime}
            mode={dateTimeMode}
            is24Hour={false}
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={onDateTimeChange}
          />
        )}

        {showDeadlinePicker && (
          <DateTimePicker
            value={deadline}
            mode={dateTimeMode}
            is24Hour={false}
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={onDeadlineChange}
            minimumDate={dateTime}
          />
        )}

        <TouchableOpacity style={styles.submitButton} onPress={handleAddTask}>
          <Text style={styles.submitButtonText}>Add Task</Text>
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
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    color: '#333',
  },
  textArea: {
    height: 100,
  },
  priorityContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  priorityButton: {
    flex: 1,
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#e0e0e0',
    alignItems: 'center',
  },
  priorityButtonLow: {
    backgroundColor: '#34C759',
    borderColor: '#34C759',
  },
  priorityButtonMedium: {
    backgroundColor: '#FF9500',
    borderColor: '#FF9500',
  },
  priorityButtonHigh: {
    backgroundColor: '#FF3B30',
    borderColor: '#FF3B30',
  },
  priorityText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  priorityTextActive: {
    color: '#fff',
  },
  dateButton: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  dateButtonText: {
    fontSize: 16,
    color: '#333',
  },
  submitButton: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 40,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default AddTaskScreen;
