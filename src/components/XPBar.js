import React from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { OREN_STATES } from '../data';

export function XPBar({ xp, level }) {
  const anim = React.useRef(new Animated.Value(0)).current;
  const current = OREN_STATES[level];
  const next = OREN_STATES[Math.min(level + 1, OREN_STATES.length - 1)];
  const progress =
    level >= OREN_STATES.length - 1
      ? 1
      : (xp - current.xpNeeded) / (next.xpNeeded - current.xpNeeded);

  React.useEffect(() => {
    Animated.timing(anim, {
      toValue: Math.min(1, Math.max(0, progress)),
      duration: 600,
      useNativeDriver: false,
    }).start();
  }, [progress]);

  const width = anim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });

  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        <Text style={styles.label}>XP: {xp}</Text>
        <Text style={styles.label}>
          {level < OREN_STATES.length - 1 ? `Next: ${next.xpNeeded}` : 'MAX!'}
        </Text>
      </View>
      <View style={styles.track}>
        <Animated.View style={[styles.fill, { width }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { width: '100%' },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  label: { fontSize: 12, color: '#ea580c' },
  track: {
    height: 12,
    backgroundColor: '#ffedd5',
    borderRadius: 99,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#fed7aa',
  },
  fill: {
    height: '100%',
    borderRadius: 99,
    backgroundColor: '#f97316',
  },
});
