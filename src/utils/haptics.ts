/**
 * Haptics Utility
 * 
 * Provides tactile feedback for user interactions
 * Helps elderly users confirm their actions
 */

import { Platform, Vibration } from 'react-native';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';
import { HapticPattern } from '../types';

/**
 * Haptic feedback options
 */
const hapticOptions = {
  enableVibrateFallback: true,
  ignoreAndroidSystemSettings: false,
};

/**
 * Trigger haptic feedback
 */
export const triggerHaptic = (pattern: HapticPattern = 'light'): void => {
  if (Platform.OS !== 'ios') {
    // Fallback to simple vibration on Android
    Vibration.vibrate(50);
    return;
  }

  try {
    switch (pattern) {
      case 'success':
        ReactNativeHapticFeedback.trigger('notificationSuccess', hapticOptions);
        break;
      case 'warning':
        ReactNativeHapticFeedback.trigger('notificationWarning', hapticOptions);
        break;
      case 'error':
        ReactNativeHapticFeedback.trigger('notificationError', hapticOptions);
        break;
      case 'light':
        ReactNativeHapticFeedback.trigger('impactLight', hapticOptions);
        break;
      case 'medium':
        ReactNativeHapticFeedback.trigger('impactMedium', hapticOptions);
        break;
      case 'heavy':
        ReactNativeHapticFeedback.trigger('impactHeavy', hapticOptions);
        break;
      default:
        ReactNativeHapticFeedback.trigger('impactLight', hapticOptions);
    }
  } catch (error) {
    console.warn('Haptic feedback failed:', error);
    // Silently fail - haptics are nice-to-have
  }
};

/**
 * Haptic patterns for specific actions
 */
export const haptics = {
  // Todo actions
  todoAdded: () => triggerHaptic('success'),
  todoCompleted: () => triggerHaptic('success'),
  todoDeleted: () => triggerHaptic('medium'),
  
  // UI interactions
  buttonPress: () => triggerHaptic('light'),
  buttonPressImportant: () => triggerHaptic('medium'),
  
  // Celebrations
  celebration: () => {
    // Multiple haptics for celebration
    triggerHaptic('success');
    setTimeout(() => triggerHaptic('light'), 100);
    setTimeout(() => triggerHaptic('light'), 200);
  },
  
  // Errors
  error: () => triggerHaptic('error'),
  warning: () => triggerHaptic('warning'),
};
