/**
 * Todo Storage Service
 * 
 * Handles all todo CRUD operations using AsyncStorage
 * All data is stored locally on the device
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Todo, STORAGE_KEYS } from '../types';

/**
 * Generate a unique ID for todos
 */
const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Get all todos from storage
 */
export const getTodos = async (): Promise<Todo[]> => {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEYS.TODOS);
    if (!json) {
      return [];
    }
    const todos = JSON.parse(json);
    // Sort by creation date (newest first)
    return todos.sort((a: Todo, b: Todo) => b.createdAt - a.createdAt);
  } catch (error) {
    console.error('Error loading todos:', error);
    throw new Error('Failed to load todos. Please try again.');
  }
};

/**
 * Save todos to storage
 */
export const saveTodos = async (todos: Todo[]): Promise<void> => {
  try {
    const json = JSON.stringify(todos);
    await AsyncStorage.setItem(STORAGE_KEYS.TODOS, json);
  } catch (error) {
    console.error('Error saving todos:', error);
    throw new Error('Failed to save todos. Please try again.');
  }
};

/**
 * Add a new todo
 */
export const addTodo = async (text: string): Promise<Todo> => {
  try {
    // Validate input
    if (!text || text.trim().length === 0) {
      throw new Error('Todo text cannot be empty');
    }

    // Create new todo
    const newTodo: Todo = {
      id: generateId(),
      text: text.trim(),
      completed: false,
      createdAt: Date.now(),
    };

    // Get existing todos
    const todos = await getTodos();
    
    // Add new todo at the beginning
    const updatedTodos = [newTodo, ...todos];
    
    // Save to storage
    await saveTodos(updatedTodos);
    
    return newTodo;
  } catch (error) {
    console.error('Error adding todo:', error);
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to add todo. Please try again.');
  }
};

/**
 * Update an existing todo
 */
export const updateTodo = async (
  id: string,
  updates: Partial<Todo>
): Promise<void> => {
  try {
    const todos = await getTodos();
    const index = todos.findIndex(todo => todo.id === id);
    
    if (index === -1) {
      throw new Error('Todo not found');
    }
    
    // Update the todo
    todos[index] = {
      ...todos[index],
      ...updates,
    };
    
    await saveTodos(todos);
  } catch (error) {
    console.error('Error updating todo:', error);
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to update todo. Please try again.');
  }
};

/**
 * Mark a todo as completed
 */
export const completeTodo = async (id: string): Promise<void> => {
  try {
    const todos = await getTodos();
    const todo = todos.find(t => t.id === id);
    
    if (!todo) {
      throw new Error('Todo not found');
    }
    
    await updateTodo(id, {
      completed: !todo.completed,
      completedAt: !todo.completed ? Date.now() : undefined,
    });
  } catch (error) {
    console.error('Error completing todo:', error);
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to complete todo. Please try again.');
  }
};

/**
 * Delete a todo
 */
export const deleteTodo = async (id: string): Promise<void> => {
  try {
    const todos = await getTodos();
    const filteredTodos = todos.filter(todo => todo.id !== id);
    
    if (filteredTodos.length === todos.length) {
      throw new Error('Todo not found');
    }
    
    await saveTodos(filteredTodos);
  } catch (error) {
    console.error('Error deleting todo:', error);
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to delete todo. Please try again.');
  }
};

/**
 * Clear all completed todos
 */
export const clearCompleted = async (): Promise<void> => {
  try {
    const todos = await getTodos();
    const activeTodos = todos.filter(todo => !todo.completed);
    await saveTodos(activeTodos);
  } catch (error) {
    console.error('Error clearing completed todos:', error);
    throw new Error('Failed to clear completed todos. Please try again.');
  }
};

/**
 * Get todo count (for premium limit check)
 */
export const getTodoCount = async (): Promise<number> => {
  try {
    const todos = await getTodos();
    return todos.length;
  } catch (error) {
    console.error('Error getting todo count:', error);
    return 0;
  }
};

/**
 * Clear all todos (for testing/reset)
 */
export const clearAllTodos = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEYS.TODOS);
  } catch (error) {
    console.error('Error clearing all todos:', error);
    throw new Error('Failed to clear todos. Please try again.');
  }
};
