/**
 * Encouragement Messages
 * 
 * Random encouraging messages for when users complete todos
 * Makes the app feel warm and supportive
 */

import { EncouragementMessage } from '../types';

/**
 * Pool of encouraging messages
 * These are shown when users complete todos
 */
const encouragementMessages: EncouragementMessage[] = [
  { text: 'Great job!', emoji: '🎉' },
  { text: 'You did it!', emoji: '✨' },
  { text: 'Awesome!', emoji: '🌟' },
  { text: 'Well done!', emoji: '👏' },
  { text: 'Fantastic!', emoji: '🎊' },
  { text: 'You\'re amazing!', emoji: '⭐' },
  { text: 'Keep it up!', emoji: '💪' },
  { text: 'Wonderful!', emoji: '🌈' },
  { text: 'You rock!', emoji: '🎸' },
  { text: 'Brilliant!', emoji: '💡' },
  { text: 'Superb!', emoji: '🏆' },
  { text: 'Excellent!', emoji: '🎯' },
  { text: 'Outstanding!', emoji: '🌺' },
  { text: 'Marvelous!', emoji: '✅' },
  { text: 'You\'re on fire!', emoji: '🔥' },
  { text: 'Incredible!', emoji: '🚀' },
  { text: 'Way to go!', emoji: '🎈' },
  { text: 'Perfect!', emoji: '💯' },
  { text: 'Monkey proud!', emoji: '🐵' },
  { text: 'You\'re the best!', emoji: '🌟' },
];

/**
 * Get a random encouragement message
 */
export const getRandomEncouragement = (): EncouragementMessage => {
  const randomIndex = Math.floor(Math.random() * encouragementMessages.length);
  return encouragementMessages[randomIndex];
};

/**
 * Get encouragement based on streak
 * (Future feature: daily streak tracking)
 */
export const getStreakEncouragement = (streak: number): EncouragementMessage => {
  if (streak >= 30) {
    return { text: 'Amazing 30-day streak!', emoji: '🏆' };
  } else if (streak >= 14) {
    return { text: 'Two weeks strong!', emoji: '💪' };
  } else if (streak >= 7) {
    return { text: 'One week streak!', emoji: '🎉' };
  } else if (streak >= 3) {
    return { text: `${streak} days in a row!`, emoji: '🔥' };
  } else {
    return getRandomEncouragement();
  }
};

/**
 * Empty state messages
 * Shown when user has no todos
 */
export const emptyStateMessages = [
  { text: 'All done! Time to relax 😊', emoji: '🌴' },
  { text: 'Nothing to do! Enjoy your day 🌞', emoji: '☀️' },
  { text: 'You\'re all caught up! 🎉', emoji: '✨' },
  { text: 'No tasks yet. Tap + to add one!', emoji: '👆' },
  { text: 'Ready for a productive day?', emoji: '💪' },
];

/**
 * Get a random empty state message
 */
export const getEmptyStateMessage = (): EncouragementMessage => {
  const randomIndex = Math.floor(Math.random() * emptyStateMessages.length);
  return emptyStateMessages[randomIndex];
};

/**
 * Welcome messages for first-time users
 */
export const welcomeMessages = [
  { text: 'Welcome to TodoMonkey!', emoji: '🐵' },
  { text: 'Let\'s get organized!', emoji: '📝' },
  { text: 'Ready to be productive?', emoji: '🚀' },
];

/**
 * Get welcome message
 */
export const getWelcomeMessage = (): EncouragementMessage => {
  return welcomeMessages[0]; // Always show first welcome message
};
