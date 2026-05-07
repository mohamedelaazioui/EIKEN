import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, TextInput, Animated,
  PanResponder, Dimensions,
} from 'react-native';
import * as Speech from 'expo-speech';
import { getWrongOptions, shuffle } from '../data';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SWIPE_THRESHOLD = 80;

function speak(word) {
  Speech.speak(word, { language: 'en-US', rate: 0.85 });
}

function MCQOptions({ word, allWords, onSelect }) {
  const [selected, setSelected] = React.useState(null);
  const [options] = React.useState(() => {
    const wrongs = getWrongOptions(word, allWords);
    return shuffle([word.meaning, ...wrongs]);
  });

  const handlePress = (opt) => {
    if (selected) return;
    setSelected(opt);
    setTimeout(() => onSelect(opt === word.meaning), 700);
  };

  return (
    <View style={mcqStyles.grid}>
      {options.map((opt, i) => {
        const isCorrect = opt === word.meaning;
        const isSelected = selected === opt;
        let bg = '#fff7ed';
        let border = '#fed7aa';
        let textColor = '#374151';
        if (isSelected && isCorrect)  { bg = '#dcfce7'; border = '#86efac'; textColor = '#166534'; }
        if (isSelected && !isCorrect) { bg = '#fee2e2'; border = '#fca5a5'; textColor = '#991b1b'; }
        if (selected && !isSelected && isCorrect) { bg = '#f0fdf4'; border = '#86efac'; textColor = '#166534'; }
        return (
          <TouchableOpacity
            key={i}
            style={[mcqStyles.btn, { backgroundColor: bg, borderColor: border }]}
            onPress={() => handlePress(opt)}
            activeOpacity={0.8}
          >
            <Text style={[mcqStyles.btnText, { color: textColor }]}>{opt}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const mcqStyles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 16 },
  btn: { width: '47%', borderRadius: 14, borderWidth: 2, padding: 14, alignItems: 'center' },
  btnText: { fontSize: 13, fontWeight: '600', textAlign: 'center' },
});

function FillInput({ word, onSelect }) {
  const [value, setValue] = React.useState('');
  const [submitted, setSubmitted] = React.useState(false);

  const submit = () => {
    if (submitted) return;
    setSubmitted(true);
    const correct = value.trim().toLowerCase() === word.word.toLowerCase();
    setTimeout(() => onSelect(correct), 700);
  };

  const isCorrect = submitted && value.trim().toLowerCase() === word.word.toLowerCase();
  const isWrong = submitted && !isCorrect;

  return (
    <View style={fillStyles.container}>
      <Text style={fillStyles.hint}>意味: <Text style={{ fontWeight: '700', color: '#374151' }}>{word.meaning}</Text></Text>
      <TextInput
        style={[
          fillStyles.input,
          isCorrect && fillStyles.inputCorrect,
          isWrong && fillStyles.inputWrong,
        ]}
        value={value}
        onChangeText={setValue}
        onSubmitEditing={submit}
        placeholder="英単語を入力..."
        placeholderTextColor="#d1d5db"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="done"
      />
      <TouchableOpacity style={fillStyles.btn} onPress={submit} activeOpacity={0.85}>
        <Text style={fillStyles.btnText}>確認する ✓</Text>
      </TouchableOpacity>
    </View>
  );
}

const fillStyles = StyleSheet.create({
  container: { marginTop: 16, gap: 10 },
  hint: { textAlign: 'center', fontSize: 13, color: '#6b7280' },
  input: { borderWidth: 2, borderColor: '#fed7aa', borderRadius: 14, padding: 14, fontSize: 18, textAlign: 'center', fontWeight: '700', color: '#1f2937' },
  inputCorrect: { borderColor: '#86efac', backgroundColor: '#f0fdf4', color: '#166534' },
  inputWrong: { borderColor: '#fca5a5', backgroundColor: '#fef2f2', color: '#991b1b' },
  btn: { paddingVertical: 14, borderRadius: 14, backgroundColor: '#f97316', alignItems: 'center' },
  btnText: { fontSize: 16, fontWeight: '700', color: '#fff' },
});

export default function QuizScreen({ navigation, route }) {
  const { grade, words, quizMode, xp: initXp = 0, orenLevel: initLevel = 0, gradeStats: initStats = {}, streakDays = 3 } = route.params;
  const [index, setIndex] = React.useState(0);
  const [session, setSession] = React.useState({ correct: 0, wrong: 0, total: 0 });
  const [xp, setXp] = React.useState(initXp);
  const [orenLevel, setOrenLevel] = React.useState(initLevel);
  const [feedback, setFeedback] = React.useState(null); // 'correct' | 'wrong' | null
  const slideAnim = React.useRef(new Animated.Value(0)).current;
  const feedbackAnim = React.useRef(new Animated.Value(0)).current;

  const word = words[index];
  const progress = index / words.length;

  React.useEffect(() => {
    Animated.spring(slideAnim, { toValue: 1, friction: 7, useNativeDriver: true }).start();
    speak(word.word);
  }, [index]);

  const flashFeedback = (type) => {
    setFeedback(type);
    Animated.sequence([
      Animated.timing(feedbackAnim, { toValue: 1, duration: 80, useNativeDriver: true }),
      Animated.timing(feedbackAnim, { toValue: 0, duration: 400, useNativeDriver: true }),
    ]).start(() => setFeedback(null));
  };

  const advance = (correct) => {
    const newSession = {
      correct: session.correct + (correct ? 1 : 0),
      wrong: session.wrong + (correct ? 0 : 1),
      total: session.total + 1,
    };
    setSession(newSession);
    if (correct) {
      const newXp = xp + 10;
      setXp(newXp);
      // Level up?
      const OREN_STATES = require('../data').OREN_STATES;
      const newLevel = OREN_STATES.findIndex((s, i) =>
        i === OREN_STATES.length - 1 || newXp < OREN_STATES[i + 1].xpNeeded
      );
      if (newLevel > orenLevel) setOrenLevel(newLevel);
    }
    flashFeedback(correct ? 'correct' : 'wrong');

    if (index >= words.length - 1) {
      const newStats = { ...initStats };
      const prev = newStats[grade] || { correct: 0, total: 0 };
      newStats[grade] = {
        correct: prev.correct + newSession.correct,
        total: prev.total + newSession.total,
      };
      setTimeout(() =>
        navigation.replace('Results', {
          grade, session: newSession, xp: xp + (correct ? 10 : 0),
          orenLevel: (() => {
            const OREN_STATES = require('../data').OREN_STATES;
            const nxp = xp + (correct ? 10 : 0);
            return OREN_STATES.findIndex((s, i) =>
              i === OREN_STATES.length - 1 || nxp < OREN_STATES[i + 1].xpNeeded
            );
          })(),
          gradeStats: newStats, streakDays,
        }), 400);
    } else {
      slideAnim.setValue(0);
      setIndex((i) => i + 1);
    }
  };

  // Swipe gesture
  const panResponder = React.useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderRelease: (_, g) => {
        if (g.dx > SWIPE_THRESHOLD) advance(true);
        else if (g.dx < -SWIPE_THRESHOLD) advance(false);
      },
    })
  ).current;

  const translateY = slideAnim.interpolate({ inputRange: [0, 1], outputRange: [40, 0] });
  const opacity = slideAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 1] });

  return (
    <View style={styles.screen}>
      {/* Feedback overlay */}
      <Animated.View
        pointerEvents="none"
        style={[styles.feedbackOverlay, { opacity: feedbackAnim }]}
      >
        <Text style={styles.feedbackEmoji}>{feedback === 'correct' ? '⭕' : '❌'}</Text>
      </Animated.View>

      {/* Progress bar */}
      <View style={styles.progressWrap}>
        <TouchableOpacity onPress={() => navigation.navigate('Dashboard', { xp, orenLevel, gradeStats: initStats, streakDays })} style={styles.closeBtn}>
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>
        <View style={styles.progressTrack}>
          <Animated.View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
        </View>
        <Text style={styles.counterText}>{index + 1}/{words.length}</Text>
      </View>

      {/* Score chips */}
      <View style={styles.chipRow}>
        <View style={[styles.chip, { backgroundColor: '#dcfce7' }]}>
          <Text style={[styles.chipText, { color: '#166534' }]}>✅ {session.correct}</Text>
        </View>
        <View style={[styles.chip, { backgroundColor: '#fee2e2' }]}>
          <Text style={[styles.chipText, { color: '#991b1b' }]}>❌ {session.wrong}</Text>
        </View>
        <View style={[styles.chip, { backgroundColor: '#ffedd5', marginLeft: 'auto' }]}>
          <Text style={[styles.chipText, { color: '#c2410c' }]}>⭐ +{session.correct * 10} XP</Text>
        </View>
      </View>

      {/* Card */}
      <Animated.View
        style={[styles.card, { opacity, transform: [{ translateY }] }]}
        {...panResponder.panHandlers}
      >
        {/* Word */}
        <View style={styles.wordSection}>
          <Text style={styles.wordText}>{word.word}</Text>
          <TouchableOpacity onPress={() => speak(word.word)} style={styles.speakBtn}>
            <Text style={styles.speakIcon}>🔊</Text>
          </TouchableOpacity>
          <Text style={styles.phrase} numberOfLines={2}>
            "{word.phrase.replace(new RegExp(`\\b${word.word}\\b`, 'i'), '___')}"
          </Text>
        </View>

        {quizMode === 'mcq'
          ? <MCQOptions key={index} word={word} allWords={words} onSelect={advance} />
          : <FillInput key={index} word={word} onSelect={advance} />
        }

        <Text style={styles.swipeHint}>← スワイプでスキップ →</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFF8F0', paddingHorizontal: 20, paddingTop: 56 },
  feedbackOverlay: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center', zIndex: 50, pointerEvents: 'none' },
  feedbackEmoji: { fontSize: 120 },
  progressWrap: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 16 },
  closeBtn: { padding: 4 },
  closeText: { fontSize: 20, color: '#f97316' },
  progressTrack: { flex: 1, height: 12, backgroundColor: '#ffedd5', borderRadius: 99, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#f97316', borderRadius: 99 },
  counterText: { fontSize: 13, fontWeight: '700', color: '#f97316' },
  chipRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  chip: { borderRadius: 99, paddingHorizontal: 12, paddingVertical: 6 },
  chipText: { fontSize: 13, fontWeight: '700' },
  card: { backgroundColor: '#fff', borderRadius: 28, padding: 24, borderWidth: 1, borderColor: '#ffedd5', elevation: 4, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 12 },
  wordSection: { alignItems: 'center', marginBottom: 4 },
  wordText: { fontSize: 38, fontWeight: '900', color: '#1f2937' },
  speakBtn: { marginTop: 6 },
  speakIcon: { fontSize: 22 },
  phrase: { marginTop: 10, fontSize: 13, color: '#9ca3af', fontStyle: 'italic', textAlign: 'center', paddingHorizontal: 8 },
  swipeHint: { marginTop: 20, textAlign: 'center', fontSize: 11, color: '#d1d5db' },
});
