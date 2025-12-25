/**
 * Authentication service
 * This is a simplified local authentication for demonstration
 * In production, integrate with Firebase Authentication
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../types';

const USERS_STORAGE_KEY = '@users';
const CURRENT_USER_KEY = '@current_user';

interface StoredUser {
  email: string;
  password: string;
  uid: string;
}

/**
 * Register a new user
 */
export const registerUser = async (
  email: string,
  password: string
): Promise<User> => {
  try {
    // Get existing users
    const usersJson = await AsyncStorage.getItem(USERS_STORAGE_KEY);
    const users: StoredUser[] = usersJson ? JSON.parse(usersJson) : [];

    // Check if user already exists
    const existingUser = users.find((u) => u.email === email);
    if (existingUser) {
      throw new Error('User already exists');
    }

    // Create new user
    const newUser: StoredUser = {
      email,
      password, // In production, hash the password!
      uid: `user_${Date.now()}`,
    };

    // Save user
    users.push(newUser);
    await AsyncStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));

    // Return user without password
    return { uid: newUser.uid, email: newUser.email };
  } catch (error) {
    throw error;
  }
};

/**
 * Login user
 */
export const loginUser = async (
  email: string,
  password: string
): Promise<User> => {
  try {
    const usersJson = await AsyncStorage.getItem(USERS_STORAGE_KEY);
    const users: StoredUser[] = usersJson ? JSON.parse(usersJson) : [];

    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      throw new Error('Invalid email or password');
    }

    // Save current user
    await AsyncStorage.setItem(
      CURRENT_USER_KEY,
      JSON.stringify({ uid: user.uid, email: user.email })
    );

    return { uid: user.uid, email: user.email };
  } catch (error) {
    throw error;
  }
};

/**
 * Logout user
 */
export const logoutUser = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(CURRENT_USER_KEY);
  } catch (error) {
    console.error('Error logging out:', error);
  }
};

/**
 * Get current user
 */
export const getCurrentUser = async (): Promise<User | null> => {
  try {
    const userJson = await AsyncStorage.getItem(CURRENT_USER_KEY);
    return userJson ? JSON.parse(userJson) : null;
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
};
