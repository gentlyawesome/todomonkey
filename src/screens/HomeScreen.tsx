/**
 * HomeScreen
 * 
 * Main screen of the app showing:
 * - Todo input
 * - List of todos
 * - Empty state when no todos
 * - Celebration overlay when completing todos
 */

import React, { useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Text,
  ActivityIndicator,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useTodos } from '../hooks/useTodos';
import { TodoItem } from '../components/TodoItem';
import { TodoInput } from '../components/TodoInput';
import { EmptyState } from '../components/EmptyState';
import { CelebrationOverlay } from '../components/CelebrationOverlay';
import { theme } from '../theme';
import { haptics } from '../utils/haptics';
import { announceTodoCompleted } from '../utils/accessibility';
import { getRandomEncouragement } from '../utils/encouragement';

export const HomeScreen: React.FC = () => {
  const { todos, loading, addTodo, completeTodo, deleteTodo } = useTodos();
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationMessage, setCelebrationMessage] = useState('');

  const handleComplete = async (id: string) => {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;

    // If marking as complete (not uncomplete), show celebration
    if (!todo.completed) {
      haptics.celebration();
      const encouragement = getRandomEncouragement();
      setCelebrationMessage(`${encouragement.emoji} ${encouragement.text}`);
      setShowCelebration(true);
      announceTodoCompleted(todo.text);
      
      // Hide celebration after 2 seconds
      setTimeout(() => {
        setShowCelebration(false);
      }, 2000);
    }

    await completeTodo(id);
  };

  const handleAdd = async (text: string) => {
    await addTodo(text);
  };

  const handleDelete = async (id: string) => {
    await deleteTodo(id);
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <Text style={styles.loadingText}>Loading your todos...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background} />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>TodoMonkey 🐵</Text>
        <Text style={styles.subtitle}>
          {todos.length === 0
            ? 'No todos yet'
            : `${todos.filter(t => !t.completed).length} active`}
        </Text>
      </View>

      {/* Todo Input */}
      <View style={styles.inputContainer}>
        <TodoInput onAdd={handleAdd} />
      </View>

      {/* Todo List or Empty State */}
      {todos.length === 0 ? (
        <EmptyState />
      ) : (
        <FlatList
          data={todos}
          renderItem={({ item }) => (
            <TodoItem
              todo={item}
              onComplete={handleComplete}
              onDelete={handleDelete}
            />
          )}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Celebration Overlay */}
      <CelebrationOverlay
        visible={showCelebration}
        message={celebrationMessage}
        onComplete={() => setShowCelebration(false)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  loadingText: {
    marginTop: theme.spacing.md,
    fontSize: theme.typography.sizes.large,
    color: theme.colors.textMedium,
  },
  
  header: {
    paddingHorizontal: theme.spacing.screen.paddingHorizontal,
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.lg,
  },
  
  title: {
    fontSize: theme.typography.sizes.xxlarge,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.textDark,
    marginBottom: theme.spacing.xs,
  },
  
  subtitle: {
    fontSize: theme.typography.sizes.base,
    fontWeight: theme.typography.weights.regular,
    color: theme.colors.textMedium,
  },
  
  inputContainer: {
    paddingHorizontal: theme.spacing.screen.paddingHorizontal,
    marginBottom: theme.spacing.md,
  },
  
  listContent: {
    paddingHorizontal: theme.spacing.screen.paddingHorizontal,
    paddingBottom: theme.spacing.xl,
  },
  
  celebrationOverlay: {
    position: 'absolute',
    top: '40%',
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 215, 0, 0.95)',
    paddingVertical: theme.spacing.xl,
    paddingHorizontal: theme.spacing.lg,
    marginHorizontal: theme.spacing.xl,
    borderRadius: theme.spacing.borderRadius.xlarge,
    ...theme.shadows.large,
  },
  
  celebrationText: {
    fontSize: theme.typography.sizes.xlarge,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.textDark,
    textAlign: 'center',
  },
});
