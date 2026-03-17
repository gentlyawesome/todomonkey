/**
 * TodoMonkey Type Definitions
 * 
 * Central location for all TypeScript types and interfaces
 */

/**
 * Todo Item
 */
export interface Todo {
  id: string;              // UUID
  text: string;            // Todo content
  completed: boolean;      // Completion status
  createdAt: number;       // Timestamp (milliseconds)
  completedAt?: number;    // Completion timestamp (optional)
}

/**
 * App Settings
 */
export interface AppSettings {
  // Text size preference
  textSize: 'normal' | 'large' | 'xlarge';
  
  // Sound effects
  soundEnabled: boolean;
  
  // Haptic feedback
  hapticsEnabled: boolean;
  
  // Premium status
  isPremium: boolean;
}

/**
 * Monkey Mascot Moods
 */
export type MonkeyMood = 
  | 'happy'           // Default state
  | 'celebrating'     // When todo completed
  | 'encouraging';    // When list is empty

/**
 * Encouragement Messages
 */
export interface EncouragementMessage {
  text: string;
  emoji: string;
}

/**
 * Navigation Types
 */
export type RootStackParamList = {
  Home: undefined;
  Settings: undefined;
};

/**
 * Component Props Types
 */

// TodoItem Props
export interface TodoItemProps {
  todo: Todo;
  onComplete: (id: string) => void;
  onDelete: (id: string) => void;
}

// TodoInput Props
export interface TodoInputProps {
  onAdd: (text: string) => void;
}

// MonkeyMascot Props
export interface MonkeyMascotProps {
  mood: MonkeyMood;
  size?: 'small' | 'medium' | 'large';
}

// CelebrationOverlay Props
export interface CelebrationOverlayProps {
  visible: boolean;
  message: string;
  onComplete: () => void;
}

// Button Props
export interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  icon?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
}

/**
 * Service Return Types
 */

// Todo Storage Service
export interface TodoStorageService {
  getTodos: () => Promise<Todo[]>;
  saveTodos: (todos: Todo[]) => Promise<void>;
  addTodo: (todo: Todo) => Promise<void>;
  updateTodo: (id: string, updates: Partial<Todo>) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
}

/**
 * Hook Return Types
 */

// useTodos Hook
export interface UseTodosReturn {
  todos: Todo[];
  loading: boolean;
  error: string | null;
  addTodo: (text: string) => Promise<void>;
  completeTodo: (id: string) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
  clearCompleted: () => Promise<void>;
}

// useSettings Hook
export interface UseSettingsReturn {
  settings: AppSettings;
  updateSettings: (updates: Partial<AppSettings>) => Promise<void>;
  loading: boolean;
}

/**
 * Utility Types
 */

// Create Todo Input (without id and timestamps)
export type CreateTodoInput = Pick<Todo, 'text'>;

// Update Todo Input (partial updates)
export type UpdateTodoInput = Partial<Omit<Todo, 'id' | 'createdAt'>>;

/**
 * Constants
 */

// Storage Keys
export const STORAGE_KEYS = {
  TODOS: '@todomonkey:todos',
  SETTINGS: '@todomonkey:settings',
  PREMIUM: '@todomonkey:premium',
} as const;

// Limits
export const LIMITS = {
  FREE_TODO_COUNT: 10,
  MAX_TODO_TEXT_LENGTH: 500,
} as const;

// Haptic Patterns
export type HapticPattern = 
  | 'success'
  | 'warning'
  | 'error'
  | 'light'
  | 'medium'
  | 'heavy';
