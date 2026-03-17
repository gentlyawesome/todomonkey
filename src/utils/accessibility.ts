/**
 * Accessibility Utilities
 * 
 * Helper functions for VoiceOver and accessibility features
 * Ensures elderly users can navigate the app with screen readers
 */

import { AccessibilityInfo } from 'react-native';

/**
 * Check if screen reader is enabled
 */
export const isScreenReaderEnabled = async (): Promise<boolean> => {
  try {
    return await AccessibilityInfo.isScreenReaderEnabled();
  } catch (error) {
    console.warn('Failed to check screen reader status:', error);
    return false;
  }
};

/**
 * Announce message to screen reader
 * Useful for dynamic content changes
 */
export const announceForAccessibility = (message: string): void => {
  try {
    AccessibilityInfo.announceForAccessibility(message);
  } catch (error) {
    console.warn('Failed to announce for accessibility:', error);
  }
};

/**
 * Generate accessibility label for todo item
 */
export const getTodoAccessibilityLabel = (
  text: string,
  completed: boolean
): string => {
  const status = completed ? 'completed' : 'not completed';
  return `${text}, ${status}`;
};

/**
 * Generate accessibility hint for todo item
 */
export const getTodoAccessibilityHint = (completed: boolean): string => {
  return completed
    ? 'Double tap to mark as not completed'
    : 'Double tap to mark as completed';
};

/**
 * Announce todo added
 */
export const announceTodoAdded = (text: string): void => {
  announceForAccessibility(`Todo added: ${text}`);
};

/**
 * Announce todo completed
 */
export const announceTodoCompleted = (text: string): void => {
  announceForAccessibility(`Todo completed: ${text}`);
};

/**
 * Announce todo deleted
 */
export const announceTodoDeleted = (text: string): void => {
  announceForAccessibility(`Todo deleted: ${text}`);
};

/**
 * Announce celebration
 */
export const announceCelebration = (message: string): void => {
  announceForAccessibility(message);
};

/**
 * Common accessibility props for buttons
 */
export const getButtonAccessibilityProps = (
  label: string,
  hint?: string,
  role: 'button' | 'link' | 'imagebutton' = 'button'
) => ({
  accessible: true,
  accessibilityLabel: label,
  accessibilityHint: hint,
  accessibilityRole: role,
});

/**
 * Common accessibility props for text inputs
 */
export const getInputAccessibilityProps = (
  label: string,
  hint?: string,
  value?: string
) => ({
  accessible: true,
  accessibilityLabel: label,
  accessibilityHint: hint,
  accessibilityValue: value ? { text: value } : undefined,
});

/**
 * Common accessibility props for checkboxes
 */
export const getCheckboxAccessibilityProps = (
  label: string,
  checked: boolean,
  hint?: string
) => ({
  accessible: true,
  accessibilityLabel: label,
  accessibilityHint: hint,
  accessibilityRole: 'checkbox' as const,
  accessibilityState: { checked },
});
