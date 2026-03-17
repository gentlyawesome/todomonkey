/**
 * TodoMonkey Spacing System
 * 
 * Generous spacing to prevent mis-taps and improve readability
 * Based on 8px grid system
 */

export const spacing = {
  // Base spacing units (in pixels)
  xs: 4,      // Extra small - Minimal spacing
  sm: 8,      // Small - Tight spacing
  md: 16,     // Medium - Standard spacing
  lg: 24,     // Large - Comfortable spacing
  xl: 32,     // Extra large - Generous spacing
  xxl: 48,    // Extra extra large - Very generous
  xxxl: 64,   // Maximum spacing
  
  // Semantic spacing for specific use cases
  // These are larger than typical apps for elderly users
  
  // Touch Targets
  touchTarget: {
    minimum: 60,  // 60x60px minimum (vs Apple's 44px guideline)
    comfortable: 72,  // Even larger for important actions
    large: 88,    // Extra large for primary actions
  },
  
  // Padding
  padding: {
    tiny: 4,
    small: 8,
    medium: 16,
    large: 24,
    xlarge: 32,
  },
  
  // Margins
  margin: {
    tiny: 4,
    small: 8,
    medium: 16,
    large: 24,
    xlarge: 32,
    section: 48,  // Between major sections
  },
  
  // Component-specific spacing
  button: {
    paddingVertical: 16,    // Vertical padding inside buttons
    paddingHorizontal: 24,  // Horizontal padding inside buttons
    marginBottom: 16,       // Space between stacked buttons
  },
  
  todoItem: {
    paddingVertical: 20,    // Generous vertical padding
    paddingHorizontal: 16,  // Horizontal padding
    marginBottom: 12,       // Space between todo items
  },
  
  input: {
    paddingVertical: 16,    // Comfortable input padding
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  
  screen: {
    paddingHorizontal: 20,  // Screen edge padding
    paddingTop: 16,         // Top padding
    paddingBottom: 24,      // Bottom padding (extra for safe area)
  },
  
  // Border Radius
  borderRadius: {
    none: 0,
    small: 8,
    medium: 12,
    large: 16,
    xlarge: 24,
    round: 999,  // Fully rounded (for pills/circles)
  },
  
  // Border Width
  borderWidth: {
    thin: 1,
    medium: 2,
    thick: 3,
    extraThick: 4,  // For high visibility
  },
  
  // Icon Sizes
  icon: {
    small: 24,
    medium: 32,
    large: 48,
    xlarge: 64,
  },
  
  // Avatar/Image Sizes
  avatar: {
    small: 40,
    medium: 60,
    large: 80,
    xlarge: 120,
  },
} as const;

/**
 * Helper function to get consistent spacing
 * Usage: getSpacing(2) returns 16px (2 * 8px base unit)
 */
export const getSpacing = (multiplier: number): number => {
  return multiplier * 8;
};

/**
 * Preset spacing combinations for common layouts
 */
export const layouts = {
  // Card/Container
  card: {
    padding: spacing.lg,
    margin: spacing.md,
    borderRadius: spacing.borderRadius.medium,
  },
  
  // List Item
  listItem: {
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  
  // Form Field
  formField: {
    marginBottom: spacing.lg,
    labelMarginBottom: spacing.sm,
  },
  
  // Section
  section: {
    marginBottom: spacing.xxl,
    paddingHorizontal: spacing.screen.paddingHorizontal,
  },
} as const;

export type SpacingKey = keyof typeof spacing;
