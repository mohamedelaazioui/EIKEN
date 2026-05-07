import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, Animated,
} from 'react-native';
import { OrenCharacter } from '../components/OrenCharacter';
import { XPBar } from '../components/XPBar';
import { GRADE_INFO, OREN_STATES } from '../data';

export default function DashboardScreen({ navigation, route }) {
  const { xp = 0, orenLevel = 0, streakDays = 3, gradeStats = {}, quizMode: initMode = 'mcq' } =
    route.params ?? {};
  const [quizMode, setQuizMode] = React.useState(initMode);

  const totalWords = Object.values(gradeStats).reduce((a, b) => a + (b.total || 0), 0);
  const totalCorrect = Object.values(gradeStats).reduce((a, b) => a + (b.correct || 0), 0);
  const accuracy = totalWords ? `${Math.round((totalCorrect / totalWords) * 100)}%` : '-';

  const fadeIn = React.useRef(new Animated.Value(0)).current;
  React.useEffect(() => {
    Animated.timing(fadeIn, { toValue: 1, duration: 400, useNativeDriver: true }).start();
  }, []);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Animated.View style={{ opacity: fadeIn, width: '100%' }}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>英検 <Text style={styles.titleAccent}>Vocab</Text></Text>
            <Text style={styles.subtitle}>10年分の頻出単語</Text>
          </View>
          <View style={styles.streak}>
            <Text>🔥</Text>
            <Text style={styles.streakText}>{streakDays}日連続</Text>
          </View>
        </View>

        {/* Oren card */}
        <View style={styles.card}>
          <OrenCharacter stateIndex={orenLevel} animate={false} />
          <View style={{ width: '100%', marginTop: 16 }}>
            <XPBar xp={xp} level={orenLevel} />
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          {[
            { icon: '📚', value: totalWords, label: '単語数' },
            { icon: '✅', value: accuracy, label: '正解率' },
            { icon: '⭐', value: OREN_STATES[orenLevel].name, label: 'レベル' },
          ].map((s, i) => (
            <View key={i} style={styles.statBox}>
              <Text style={styles.statIcon}>{s.icon}</Text>
              <Text style={styles.statValue} numberOfLines={1}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Mode toggle */}
        <View style={styles.modeRow}>
          {[['mcq', '4択問題'], ['fill', '穴埋め']].map(([m, label]) => (
            <TouchableOpacity
              key={m}
              onPress={() => setQuizMode(m)}
              style={[styles.modeBtn, quizMode === m && styles.modeBtnActive]}
            >
              <Text style={[styles.modeBtnText, quizMode === m && styles.modeBtnTextActive]}>
                {label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Start */}
        <TouchableOpacity
          style={styles.startBtn}
          onPress={() => navigation.navigate('GradeSelect', { quizMode, xp, orenLevel, gradeStats, streakDays })}
          activeOpacity={0.85}
        >
          <Text style={styles.startBtnText}>🚀 学習スタート！</Text>
        </TouchableOpacity>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFF8F0' },
  content: { alignItems: 'center', paddingHorizontal: 20, paddingVertical: 32 },
  header: { width: '100%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 26, fontWeight: '900', color: '#ea580c' },
  titleAccent: { color: '#f97316' },
  subtitle: { fontSize: 12, color: '#fb923c' },
  streak: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 99, paddingHorizontal: 12, paddingVertical: 6, borderWidth: 1, borderColor: '#fed7aa', gap: 4 },
  streakText: { fontSize: 13, fontWeight: '700', color: '#ea580c' },
  card: { width: '100%', backgroundColor: '#fff', borderRadius: 24, padding: 24, alignItems: 'center', marginBottom: 16, borderWidth: 1, borderColor: '#ffedd5', elevation: 3, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8 },
  statsRow: { width: '100%', flexDirection: 'row', gap: 8, marginBottom: 16 },
  statBox: { flex: 1, backgroundColor: '#fff', borderRadius: 16, padding: 12, alignItems: 'center', borderWidth: 1, borderColor: '#fff7ed', elevation: 1 },
  statIcon: { fontSize: 18 },
  statValue: { fontSize: 15, fontWeight: '900', color: '#1f2937' },
  statLabel: { fontSize: 11, color: '#9ca3af' },
  modeRow: { width: '100%', flexDirection: 'row', backgroundColor: '#fff', borderRadius: 16, padding: 4, borderWidth: 1, borderColor: '#ffedd5', marginBottom: 16 },
  modeBtn: { flex: 1, paddingVertical: 10, borderRadius: 12, alignItems: 'center' },
  modeBtnActive: { backgroundColor: '#f97316' },
  modeBtnText: { fontSize: 14, fontWeight: '700', color: '#9ca3af' },
  modeBtnTextActive: { color: '#fff' },
  startBtn: { width: '100%', paddingVertical: 18, borderRadius: 20, backgroundColor: '#f97316', alignItems: 'center', elevation: 4, shadowColor: '#f97316', shadowOpacity: 0.35, shadowRadius: 10 },
  startBtnText: { fontSize: 20, fontWeight: '900', color: '#fff' },
});
