/**
 * TodoMonkey Theme System
 * 
 * Central export for all theme tokens
 * Import this file to access colors, typography, and spacing
 * 
 * Usage:
 * import { theme } from '@/theme';
 * 
 * const styles = StyleSheet.create({
 *   container: {
 *     backgroundColor: theme.colors.background,
 *     padding: theme.spacing.md,
 *   },
 *   text: {
 *     fontSize: theme.typography.sizes.base,
 *     color: theme.colors.textDark,
 *   },
 * });
 */

import { colors } from './colors';
import { typography, textStyles } from './typography';
import { spacing, layouts, getSpacing } from './spacing';

/**
 * Complete theme object
 */
export const theme = {
  colors,
  typography,
  textStyles,
  spacing,
  layouts,
  
  // Helper functions
  getSpacing,
  
  // Common shadow styles for iOS
  shadows: {
    small: {
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2, // Android
    },
    medium: {
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 4, // Android
    },
    large: {
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.2,
      shadowRadius: 16,
      elevation: 8, // Android
    },
  },
  
  // Animation durations (in milliseconds)
  animation: {
    fast: 150,
    normal: 300,
    slow: 500,
    verySlow: 1000,
  },
} as const;

// Re-export individual modules for direct access if needed
export { colors } from './colors';
export { typography, textStyles } from './typography';
export { spacing, layouts, getSpacing } from './spacing';

// Export types
export type { ColorName } from './colors';
export type { TextStyleName } from './typography';
export type { SpacingKey } from './spacing';

/**
 * Theme type for TypeScript
 */
export type Theme = typeof theme;
