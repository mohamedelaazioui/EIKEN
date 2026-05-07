import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Animated } from 'react-native';
import { OrenCharacter } from '../components/OrenCharacter';
import { GRADE_INFO, VOCAB_DATA, shuffle } from '../data';

export default function ResultsScreen({ navigation, route }) {
  const { grade, session, xp, orenLevel, gradeStats, streakDays } = route.params;
  const info = GRADE_INFO[grade];
  const pct = session.total ? Math.round((session.correct / session.total) * 100) : 0;

  const scaleAnim = React.useRef(new Animated.Value(0.8)).current;
  const opacityAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, { toValue: 1, friction: 7, useNativeDriver: true }),
      Animated.timing(opacityAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
    ]).start();
  }, []);

  const resultColor = pct >= 80 ? '#16a34a' : pct >= 50 ? '#f97316' : '#dc2626';
  const resultEmoji = pct >= 80 ? '🎉' : pct >= 50 ? '👍' : '💪';

  const retry = () => {
    const words = shuffle(VOCAB_DATA[grade]).slice(0, 10);
    navigation.replace('Quiz', { grade, words, quizMode: 'mcq', xp, orenLevel, gradeStats, streakDays });
  };

  const goHome = () => {
    navigation.navigate('Dashboard', { xp, orenLevel, gradeStats, streakDays });
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Animated.View style={[styles.card, { transform: [{ scale: scaleAnim }], opacity: opacityAnim }]}>
        <Text style={styles.bigEmoji}>{resultEmoji}</Text>
        <Text style={styles.title}>セッション完了！</Text>
        <Text style={[styles.gradeTag, { color: info?.color }]}>{info?.label} {info?.jp}</Text>

        <Text style={[styles.pct, { color: resultColor }]}>{pct}%</Text>

        <View style={styles.statsRow}>
          {[
            { label: '正解', value: session.correct, color: '#16a34a', bg: '#f0fdf4' },
            { label: '不正解', value: session.wrong, color: '#dc2626', bg: '#fef2f2' },
            { label: '獲得XP', value: `+${session.correct * 10}`, color: '#ea580c', bg: '#fff7ed' },
          ].map((s, i) => (
            <View key={i} style={[styles.statBox, { backgroundColor: s.bg }]}>
              <Text style={[styles.statValue, { color: s.color }]}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        <OrenCharacter stateIndex={orenLevel} animate={pct >= 80} />
      </Animated.View>

      <View style={styles.btnRow}>
        <TouchableOpacity style={styles.retryBtn} onPress={retry} activeOpacity={0.85}>
          <Text style={styles.retryText}>もう一度 🔄</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.homeBtn} onPress={goHome} activeOpacity={0.85}>
          <Text style={styles.homeText}>ホームへ 🏠</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFF8F0' },
  content: { alignItems: 'center', paddingHorizontal: 20, paddingVertical: 40 },
  card: { width: '100%', backgroundColor: '#fff', borderRadius: 28, padding: 24, alignItems: 'center', marginBottom: 20, borderWidth: 1, borderColor: '#ffedd5', elevation: 4, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 12 },
  bigEmoji: { fontSize: 52 },
  title: { fontSize: 24, fontWeight: '900', color: '#1f2937', marginTop: 8 },
  gradeTag: { fontSize: 14, fontWeight: '600', marginTop: 4 },
  pct: { fontSize: 64, fontWeight: '900', marginVertical: 12 },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 20, width: '100%' },
  statBox: { flex: 1, borderRadius: 16, padding: 14, alignItems: 'center' },
  statValue: { fontSize: 22, fontWeight: '900' },
  statLabel: { fontSize: 11, color: '#6b7280', marginTop: 2 },
  btnRow: { width: '100%', flexDirection: 'row', gap: 12 },
  retryBtn: { flex: 1, paddingVertical: 16, borderRadius: 20, backgroundColor: '#f97316', alignItems: 'center' },
  retryText: { fontSize: 15, fontWeight: '700', color: '#fff' },
  homeBtn: { flex: 1, paddingVertical: 16, borderRadius: 20, backgroundColor: '#fff', borderWidth: 2, borderColor: '#fed7aa', alignItems: 'center' },
  homeText: { fontSize: 15, fontWeight: '700', color: '#f97316' },
});
