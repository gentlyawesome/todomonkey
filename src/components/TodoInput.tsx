/**
 * TodoInput Component
 * 
 * Simple input field for adding new todos with:
 * - Large text input
 * - Add button
 * - Full accessibility support
 */

import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { TodoInputProps } from '../types';
import { theme } from '../theme';
import { getInputAccessibilityProps, getButtonAccessibilityProps } from '../utils/accessibility';
import { haptics } from '../utils/haptics';

export const TodoInput: React.FC<TodoInputProps> = ({ onAdd }) => {
  const [text, setText] = useState('');

  const handleAdd = async () => {
    if (text.trim().length === 0) {
      return;
    }
    
    haptics.todoAdded();
    onAdd(text);
    setText('');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.inputRow}>
        {/* Text Input */}
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={setText}
          placeholder="What do you need to do?"
          placeholderTextColor={theme.colors.textDisabled}
          multiline
          maxLength={500}
          returnKeyType="done"
          onSubmitEditing={handleAdd}
          {...getInputAccessibilityProps(
            'Todo input',
            'Type your todo here',
            text
          )}
        />

        {/* Add Button */}
        <TouchableOpacity
          style={[
            styles.addButton,
            text.trim().length === 0 && styles.addButtonDisabled
          ]}
          onPress={handleAdd}
          disabled={text.trim().length === 0}
          {...getButtonAccessibilityProps(
            'Add todo',
            'Double tap to add this todo to your list'
          )}
        >
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      {/* Character count (subtle) */}
      {text.length > 400 && (
        <Text style={styles.characterCount}>
          {500 - text.length} characters left
        </Text>
      )}
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.lg,
  },
  
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  
  input: {
    flex: 1,
    minHeight: theme.spacing.touchTarget.comfortable,
    maxHeight: 120,
    backgroundColor: theme.colors.backgroundLight,
    borderRadius: theme.spacing.borderRadius.medium,
    borderWidth: theme.spacing.borderWidth.medium,
    borderColor: theme.colors.border,
    paddingVertical: theme.spacing.input.paddingVertical,
    paddingHorizontal: theme.spacing.input.paddingHorizontal,
    fontSize: theme.typography.sizes.medium,
    fontWeight: theme.typography.weights.regular,
    color: theme.colors.textDark,
    lineHeight: theme.typography.sizes.medium * theme.typography.lineHeights.normal,
  },
  
  addButton: {
    width: theme.spacing.touchTarget.comfortable,
    height: theme.spacing.touchTarget.comfortable,
    borderRadius: theme.spacing.borderRadius.medium,
    backgroundColor: theme.colors.success,
    justifyContent: 'center',
    alignItems: 'center',
    ...theme.shadows.medium,
  },
  
  addButtonDisabled: {
    backgroundColor: theme.colors.textDisabled,
    opacity: 0.5,
  },
  
  addButtonText: {
    fontSize: 40,
    color: theme.colors.textLight,
    fontWeight: theme.typography.weights.bold,
    lineHeight: 40,
  },
  
  characterCount: {
    fontSize: theme.typography.sizes.small,
    color: theme.colors.textMedium,
    textAlign: 'right',
    marginTop: theme.spacing.xs,
    marginRight: theme.spacing.sm,
  },
});
