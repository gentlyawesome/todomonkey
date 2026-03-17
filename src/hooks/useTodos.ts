/**
 * useTodos Hook
 * 
 * Custom hook for managing todo state
 * Handles loading, adding, completing, and deleting todos
 */

import { useState, useEffect, useCallback } from 'react';
import { Alert } from 'react-native';
import * as todoStorage from '../services/todoStorage';
import { Todo, UseTodosReturn, LIMITS } from '../types';

export const useTodos = (): UseTodosReturn => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /**
   * Load todos from storage on mount
   */
  useEffect(() => {
    loadTodos();
  }, []);

  /**
   * Load todos from storage
   */
  const loadTodos = async () => {
    try {
      setLoading(true);
      setError(null);
      const loadedTodos = await todoStorage.getTodos();
      setTodos(loadedTodos);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load todos';
      setError(errorMessage);
      Alert.alert('Error', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Add a new todo
   */
  const addTodo = useCallback(async (text: string): Promise<void> => {
    try {
      // Validate text
      if (!text || text.trim().length === 0) {
        Alert.alert('Oops!', 'Please enter some text for your todo');
        return;
      }

      // No limit - users can add unlimited todos
      const newTodo = await todoStorage.addTodo(text);
      setTodos(prevTodos => [newTodo, ...prevTodos]);
      setError(null);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to add todo';
      setError(errorMessage);
      Alert.alert('Error', errorMessage);
      throw err;
    }
  }, []);

  /**
   * Toggle todo completion status
   */
  const completeTodo = useCallback(async (id: string): Promise<void> => {
    try {
      await todoStorage.completeTodo(id);
      
      // Update local state
      setTodos(prevTodos =>
        prevTodos.map(todo =>
          todo.id === id
            ? {
                ...todo,
                completed: !todo.completed,
                completedAt: !todo.completed ? Date.now() : undefined,
              }
            : todo
        )
      );
      setError(null);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to complete todo';
      setError(errorMessage);
      Alert.alert('Error', errorMessage);
      throw err;
    }
  }, []);

  /**
   * Delete a todo
   */
  const deleteTodo = useCallback(async (id: string): Promise<void> => {
    try {
      // Find the todo to show in confirmation
      const todo = todos.find(t => t.id === id);
      if (!todo) {
        throw new Error('Todo not found');
      }

      // Confirm deletion
      Alert.alert(
        'Delete Todo',
        `Are you sure you want to delete "${todo.text}"?`,
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Delete',
            style: 'destructive',
            onPress: async () => {
              try {
                await todoStorage.deleteTodo(id);
                setTodos(prevTodos => prevTodos.filter(t => t.id !== id));
                setError(null);
              } catch (err) {
                const errorMessage = err instanceof Error ? err.message : 'Failed to delete todo';
                setError(errorMessage);
                Alert.alert('Error', errorMessage);
              }
            },
          },
        ]
      );
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete todo';
      setError(errorMessage);
      Alert.alert('Error', errorMessage);
      throw err;
    }
  }, [todos]);

  /**
   * Clear all completed todos
   */
  const clearCompleted = useCallback(async (): Promise<void> => {
    try {
      const completedCount = todos.filter(t => t.completed).length;
      
      if (completedCount === 0) {
        Alert.alert('No Completed Todos', 'You don\'t have any completed todos to clear.');
        return;
      }

      Alert.alert(
        'Clear Completed',
        `Delete ${completedCount} completed todo${completedCount > 1 ? 's' : ''}?`,
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Clear',
            style: 'destructive',
            onPress: async () => {
              try {
                await todoStorage.clearCompleted();
                setTodos(prevTodos => prevTodos.filter(t => !t.completed));
                setError(null);
              } catch (err) {
                const errorMessage = err instanceof Error ? err.message : 'Failed to clear completed todos';
                setError(errorMessage);
                Alert.alert('Error', errorMessage);
              }
            },
          },
        ]
      );
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to clear completed todos';
      setError(errorMessage);
      Alert.alert('Error', errorMessage);
      throw err;
    }
  }, [todos]);

  return {
    todos,
    loading,
    error,
    addTodo,
    completeTodo,
    deleteTodo,
    clearCompleted,
  };
};
