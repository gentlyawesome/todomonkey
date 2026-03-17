/**
 * CelebrationOverlay Component
 * 
 * Celebration animation shown when completing todos
 * Features:
 * - Confetti animation
 * - Encouraging message
 * - Auto-dismiss after 2 seconds
 */

import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import ConfettiCannon from 'react-native-confetti-cannon';
import { CelebrationOverlayProps } from '../types';
import { theme } from '../theme';

const { width, height } = Dimensions.get('window');

export const CelebrationOverlay: React.FC<CelebrationOverlayProps> = ({
  visible,
  message,
  onComplete,
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.5)).current;
  const confettiRef = useRef<any>(null);

  useEffect(() => {
    if (visible) {
      // Trigger confetti
      if (confettiRef.current) {
        confettiRef.current.start();
      }

      // Fade in and scale up
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 8,
          tension: 40,
          useNativeDriver: true,
        }),
      ]).start();

      // Auto-dismiss after 2 seconds
      const timer = setTimeout(() => {
        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(scaleAnim, {
            toValue: 0.5,
            duration: 300,
            useNativeDriver: true,
          }),
        ]).start(() => {
          onComplete();
        });
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [visible, fadeAnim, scaleAnim, onComplete]);

  if (!visible) {
    return null;
  }

  return (
    <>
      {/* Confetti */}
      <ConfettiCannon
        ref={confettiRef}
        count={50}
        origin={{ x: width / 2, y: height / 3 }}
        autoStart={false}
        fadeOut={true}
        colors={[
          theme.colors.confetti.yellow,
          theme.colors.confetti.orange,
          theme.colors.confetti.green,
          theme.colors.confetti.blue,
          theme.colors.confetti.pink,
        ]}
      />

      {/* Message Overlay */}
      <Animated.View
        style={[
          styles.overlay,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <View style={styles.messageContainer}>
          <Text style={styles.message}>{message}</Text>
        </View>
      </Animated.View>
    </>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: '35%',
    left: theme.spacing.xl,
    right: theme.spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  messageContainer: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.xl,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.spacing.borderRadius.xlarge,
    ...theme.shadows.large,
    borderWidth: theme.spacing.borderWidth.thick,
    borderColor: theme.colors.primaryDark,
  },
  
  message: {
    fontSize: theme.typography.sizes.xlarge,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.textDark,
    textAlign: 'center',
    lineHeight: theme.typography.sizes.xlarge * theme.typography.lineHeights.tight,
  },
});
