/**
 * Utility functions for validating user input
 */

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): {
  isValid: boolean;
  message: string;
} => {
  if (password.length < 6) {
    return {
      isValid: false,
      message: 'Password must be at least 6 characters',
    };
  }
  return { isValid: true, message: '' };
};

export const validateTaskTitle = (title: string): boolean => {
  return title.trim().length > 0;
};

export const validateDeadline = (deadline: string, dateTime: string): boolean => {
  const deadlineDate = new Date(deadline);
  const dateTimeDate = new Date(dateTime);
  return deadlineDate >= dateTimeDate;
};
