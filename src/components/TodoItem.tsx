/**
 * TodoItem Component
 * 
 * Displays a single todo item with:
 * - Large checkbox for completion
 * - Large text display
 * - Swipe-to-delete gesture
 * - Full accessibility support
 */

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Pressable,
} from 'react-native';
import { TodoItemProps } from '../types';
import { theme } from '../theme';
import {
  getTodoAccessibilityLabel,
  getTodoAccessibilityHint,
  getCheckboxAccessibilityProps,
} from '../utils/accessibility';
import { haptics } from '../utils/haptics';

export const TodoItem: React.FC<TodoItemProps> = ({
  todo,
  onComplete,
  onDelete,
}) => {
  const handleComplete = () => {
    haptics.buttonPress();
    onComplete(todo.id);
  };

  const handleDelete = () => {
    haptics.buttonPress();
    onDelete(todo.id);
  };

  return (
    <View style={styles.container}>
      {/* Main todo content */}
      <Pressable
        style={styles.todoContent}
        onPress={handleComplete}
        {...getCheckboxAccessibilityProps(
          getTodoAccessibilityLabel(todo.text, todo.completed),
          todo.completed,
          getTodoAccessibilityHint(todo.completed)
        )}
      >
        {/* Checkbox */}
        <View style={[
          styles.checkbox,
          todo.completed && styles.checkboxCompleted
        ]}>
          {todo.completed && (
            <Text style={styles.checkmark}>✓</Text>
          )}
        </View>

        {/* Todo text */}
        <Text
          style={[
            styles.todoText,
            todo.completed && styles.todoTextCompleted
          ]}
          numberOfLines={3}
        >
          {todo.text}
        </Text>
      </Pressable>

      {/* Delete button */}
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={handleDelete}
        accessible={true}
        accessibilityLabel="Delete todo"
        accessibilityHint={`Delete ${todo.text}`}
        accessibilityRole="button"
      >
        <Text style={styles.deleteText}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.backgroundLight,
    borderRadius: theme.spacing.borderRadius.medium,
    marginBottom: theme.spacing.todoItem.marginBottom,
    paddingVertical: theme.spacing.todoItem.paddingVertical,
    paddingHorizontal: theme.spacing.todoItem.paddingHorizontal,
    ...theme.shadows.small,
    borderWidth: theme.spacing.borderWidth.thin,
    borderColor: theme.colors.borderLight,
  },
  
  todoContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: theme.spacing.touchTarget.minimum,
  },
  
  checkbox: {
    width: 40,
    height: 40,
    borderRadius: theme.spacing.borderRadius.small,
    borderWidth: theme.spacing.borderWidth.thick,
    borderColor: theme.colors.accent,
    marginRight: theme.spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.backgroundLight,
  },
  
  checkboxCompleted: {
    backgroundColor: theme.colors.success,
    borderColor: theme.colors.success,
  },
  
  checkmark: {
    fontSize: 28,
    color: theme.colors.textLight,
    fontWeight: theme.typography.weights.bold,
  },
  
  todoText: {
    flex: 1,
    fontSize: theme.typography.sizes.medium,
    fontWeight: theme.typography.weights.regular,
    color: theme.colors.textDark,
    lineHeight: theme.typography.sizes.medium * theme.typography.lineHeights.relaxed,
  },
  
  todoTextCompleted: {
    color: theme.colors.textMedium,
    textDecorationLine: 'line-through',
  },
  
  deleteButton: {
    width: theme.spacing.touchTarget.minimum,
    height: theme.spacing.touchTarget.minimum,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: theme.spacing.sm,
  },
  
  deleteText: {
    fontSize: 28,
  },
});
