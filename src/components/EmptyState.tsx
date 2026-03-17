/**
 * EmptyState Component
 * 
 * Friendly message shown when user has no todos
 * Features the monkey mascot and encouraging text
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../theme';
import { getEmptyStateMessage } from '../utils/encouragement';

export const EmptyState: React.FC = () => {
  const message = getEmptyStateMessage();

  return (
    <View style={styles.container}>
      {/* Monkey emoji (placeholder for actual mascot) */}
      <Text style={styles.monkey}>🐵</Text>
      
      {/* Encouraging message */}
      <Text style={styles.message}>
        {message.text}
      </Text>
      
      {/* Instruction */}
      <Text style={styles.instruction}>
        Type your todo in the box above
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.xl,
    paddingVertical: theme.spacing.xxl,
  },
  
  monkey: {
    fontSize: 80,
    marginBottom: theme.spacing.lg,
  },
  
  message: {
    fontSize: theme.typography.sizes.xlarge,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.textDark,
    textAlign: 'center',
    marginBottom: theme.spacing.lg,
    lineHeight: theme.typography.sizes.xlarge * theme.typography.lineHeights.normal,
  },
  
  instruction: {
    fontSize: theme.typography.sizes.base,
    fontWeight: theme.typography.weights.regular,
    color: theme.colors.textMedium,
    textAlign: 'center',
    lineHeight: theme.typography.sizes.base * theme.typography.lineHeights.relaxed,
  },
});
