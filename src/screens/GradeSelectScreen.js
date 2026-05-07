import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { OrenCharacter } from '../components/OrenCharacter';
import { GRADE_INFO, VOCAB_DATA, shuffle } from '../data';

export default function GradeSelectScreen({ navigation, route }) {
  const { quizMode, xp, orenLevel, gradeStats = {}, streakDays } = route.params ?? {};

  const startQuiz = (grade) => {
    const words = shuffle(VOCAB_DATA[grade]).slice(0, 10);
    navigation.navigate('Quiz', { grade, words, quizMode, xp, orenLevel, gradeStats, streakDays });
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>← 戻る</Text>
        </TouchableOpacity>
        <Text style={styles.title}>級を選んでください</Text>
      </View>

      <View style={styles.card}>
        <OrenCharacter stateIndex={orenLevel ?? 0} animate={false} />
        <Text style={styles.prompt}>どの級に挑戦する？</Text>
      </View>

      <View style={styles.grid}>
        {Object.entries(GRADE_INFO).map(([key, info]) => {
          const stats = gradeStats[key] || { correct: 0, total: 0 };
          const pct = stats.total ? Math.round((stats.correct / stats.total) * 100) : null;
          return (
            <TouchableOpacity
              key={key}
              style={[styles.gradeBtn, { borderColor: info.color }]}
              onPress={() => startQuiz(key)}
              activeOpacity={0.8}
            >
              <Text style={styles.gradeEmoji}>{info.emoji}</Text>
              <Text style={[styles.gradeLabel, { color: info.color }]}>{info.label}</Text>
              <Text style={styles.gradeJp}>{info.jp}</Text>
              {pct !== null && (
                <Text style={[styles.gradePct, { color: info.color }]}>{pct}% ✓</Text>
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={styles.modehint}>
        モード: {quizMode === 'mcq' ? '4択問題' : '穴埋め問題'}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFF8F0' },
  content: { alignItems: 'center', paddingHorizontal: 20, paddingVertical: 32 },
  header: { width: '100%', flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 20 },
  backBtn: { padding: 4 },
  backText: { fontSize: 16, color: '#f97316', fontWeight: '600' },
  title: { fontSize: 20, fontWeight: '900', color: '#374151' },
  card: { width: '100%', backgroundColor: '#fff', borderRadius: 24, padding: 24, alignItems: 'center', marginBottom: 20, borderWidth: 1, borderColor: '#ffedd5', elevation: 3, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8 },
  prompt: { marginTop: 12, fontSize: 14, color: '#f97316' },
  grid: { width: '100%', flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  gradeBtn: { width: '47%', backgroundColor: '#fff9f5', borderRadius: 20, borderWidth: 2, padding: 16, alignItems: 'center', gap: 4, elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6 },
  gradeEmoji: { fontSize: 32 },
  gradeLabel: { fontSize: 15, fontWeight: '900' },
  gradeJp: { fontSize: 12, color: '#6b7280' },
  gradePct: { fontSize: 12, fontWeight: '700', marginTop: 2 },
  modehint: { marginTop: 16, fontSize: 12, color: '#9ca3af' },
});
