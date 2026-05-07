import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { OREN_STATES } from '../data';

export function OrenCharacter({ stateIndex, animate }) {
  const scale = React.useRef(new Animated.Value(1)).current;

  React.useEffect(() => {
    if (animate) {
      Animated.sequence([
        Animated.timing(scale, { toValue: 1.3, duration: 150, useNativeDriver: true }),
        Animated.timing(scale, { toValue: 0.9, duration: 100, useNativeDriver: true }),
        Animated.timing(scale, { toValue: 1.15, duration: 100, useNativeDriver: true }),
        Animated.timing(scale, { toValue: 1, duration: 150, useNativeDriver: true }),
      ]).start();
    }
    // Idle bob
    const bob = Animated.loop(
      Animated.sequence([
        Animated.timing(scale, { toValue: 1.05, duration: 1200, useNativeDriver: true }),
        Animated.timing(scale, { toValue: 1, duration: 1200, useNativeDriver: true }),
      ])
    );
    bob.start();
    return () => bob.stop();
  }, [animate]);

  const info = OREN_STATES[stateIndex] || OREN_STATES[0];
  return (
    <View style={styles.container}>
      <Animated.Text style={[styles.emoji, { transform: [{ scale }] }]}>
        {info.emoji}
      </Animated.Text>
      <Text style={styles.name}>{info.name}</Text>
      <Text style={styles.label}>{info.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: 4 },
  emoji: { fontSize: 64 },
  name: { fontSize: 14, fontWeight: '700', color: '#c2410c' },
  label: { fontSize: 12, color: '#f97316' },
});
