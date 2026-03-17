/**
 * TodoMonkey Typography System
 * 
 * Elderly-friendly font sizes (40%+ larger than standard)
 * Generous line heights for better readability
 */

export const typography = {
  // Font Sizes (in pixels)
  // Standard apps use 14-16px base, we use 20px
  sizes: {
    tiny: 14,      // For fine print only
    small: 16,     // Minimum for any readable text
    base: 20,      // Default body text (40% larger than standard 14px)
    medium: 24,    // Emphasized text
    large: 28,     // Section headers
    xlarge: 32,    // Screen titles
    xxlarge: 40,   // Hero text
    huge: 48,      // Special emphasis
  },
  
  // Font Weights
  weights: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
  
  // Line Heights (multipliers)
  // Generous spacing for easier reading
  lineHeights: {
    tight: 1.2,    // For headings
    normal: 1.5,   // Standard text
    relaxed: 1.8,  // Extra comfortable reading
  },
  
  // Letter Spacing
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
    wider: 1,
  },
  
  // Font Families
  // iOS will use SF Pro by default, which is excellent for accessibility
  families: {
    default: 'System',
    monospace: 'Courier',
  },
} as const;

/**
 * Preset text styles for common use cases
 */
export const textStyles = {
  // Headings
  h1: {
    fontSize: typography.sizes.xxlarge,
    fontWeight: typography.weights.bold,
    lineHeight: typography.sizes.xxlarge * typography.lineHeights.tight,
  },
  h2: {
    fontSize: typography.sizes.xlarge,
    fontWeight: typography.weights.bold,
    lineHeight: typography.sizes.xlarge * typography.lineHeights.tight,
  },
  h3: {
    fontSize: typography.sizes.large,
    fontWeight: typography.weights.semibold,
    lineHeight: typography.sizes.large * typography.lineHeights.normal,
  },
  
  // Body Text
  body: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.regular,
    lineHeight: typography.sizes.base * typography.lineHeights.relaxed,
  },
  bodyBold: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.semibold,
    lineHeight: typography.sizes.base * typography.lineHeights.relaxed,
  },
  bodyLarge: {
    fontSize: typography.sizes.medium,
    fontWeight: typography.weights.regular,
    lineHeight: typography.sizes.medium * typography.lineHeights.relaxed,
  },
  
  // UI Elements
  button: {
    fontSize: typography.sizes.medium,
    fontWeight: typography.weights.semibold,
    lineHeight: typography.sizes.medium * typography.lineHeights.normal,
  },
  buttonLarge: {
    fontSize: typography.sizes.large,
    fontWeight: typography.weights.bold,
    lineHeight: typography.sizes.large * typography.lineHeights.normal,
  },
  
  // Todo Items
  todoText: {
    fontSize: typography.sizes.medium,
    fontWeight: typography.weights.regular,
    lineHeight: typography.sizes.medium * typography.lineHeights.relaxed,
  },
  todoTextCompleted: {
    fontSize: typography.sizes.medium,
    fontWeight: typography.weights.regular,
    lineHeight: typography.sizes.medium * typography.lineHeights.relaxed,
    textDecorationLine: 'line-through' as const,
  },
  
  // Input Fields
  input: {
    fontSize: typography.sizes.medium,
    fontWeight: typography.weights.regular,
    lineHeight: typography.sizes.medium * typography.lineHeights.normal,
  },
  inputLarge: {
    fontSize: typography.sizes.large,
    fontWeight: typography.weights.regular,
    lineHeight: typography.sizes.large * typography.lineHeights.normal,
  },
  
  // Labels & Captions
  label: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.medium,
    lineHeight: typography.sizes.base * typography.lineHeights.normal,
  },
  caption: {
    fontSize: typography.sizes.small,
    fontWeight: typography.weights.regular,
    lineHeight: typography.sizes.small * typography.lineHeights.normal,
  },
  
  // Encouragement Messages
  encouragement: {
    fontSize: typography.sizes.xlarge,
    fontWeight: typography.weights.bold,
    lineHeight: typography.sizes.xlarge * typography.lineHeights.tight,
  },
} as const;

export type TextStyleName = keyof typeof textStyles;
