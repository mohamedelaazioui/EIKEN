import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ─── Vocabulary Data (Frequency-prioritized from 10yr Eiken data) ────────────
const VOCAB_DATA = {
  grade3: [
    { id: 1, word: "answer", meaning: "答える / 答え", phrase: "Can you answer my question?", accuracy: 0, seen: 0 },
    { id: 2, word: "borrow", meaning: "借りる", phrase: "May I borrow your pen?", accuracy: 0, seen: 0 },
    { id: 3, word: "careful", meaning: "注意深い", phrase: "Be careful when you cross the street.", accuracy: 0, seen: 0 },
    { id: 4, word: "decide", meaning: "決める", phrase: "I need to decide what to study.", accuracy: 0, seen: 0 },
    { id: 5, word: "enjoy", meaning: "楽しむ", phrase: "I enjoy listening to music.", accuracy: 0, seen: 0 },
    { id: 6, word: "forget", meaning: "忘れる", phrase: "Don't forget your homework.", accuracy: 0, seen: 0 },
    { id: 7, word: "guess", meaning: "推測する", phrase: "Can you guess the answer?", accuracy: 0, seen: 0 },
    { id: 8, word: "happen", meaning: "起こる", phrase: "What happened yesterday?", accuracy: 0, seen: 0 },
    { id: 9, word: "invite", meaning: "招待する", phrase: "She invited me to her party.", accuracy: 0, seen: 0 },
    { id: 10, word: "join", meaning: "参加する", phrase: "Would you like to join our club?", accuracy: 0, seen: 0 },
  ],
  pre2: [
    { id: 11, word: "accomplish", meaning: "達成する", phrase: "She accomplished all her goals.", accuracy: 0, seen: 0 },
    { id: 12, word: "behavior", meaning: "行動、振る舞い", phrase: "His behavior surprised everyone.", accuracy: 0, seen: 0 },
    { id: 13, word: "concentrate", meaning: "集中する", phrase: "Please concentrate on your work.", accuracy: 0, seen: 0 },
    { id: 14, word: "demonstrate", meaning: "実演する", phrase: "He demonstrated how to use the tool.", accuracy: 0, seen: 0 },
    { id: 15, word: "efficient", meaning: "効率的な", phrase: "This is a very efficient method.", accuracy: 0, seen: 0 },
    { id: 16, word: "frustrate", meaning: "不満にさせる", phrase: "The delay frustrated the passengers.", accuracy: 0, seen: 0 },
    { id: 17, word: "generous", meaning: "寛大な", phrase: "He is always generous with his time.", accuracy: 0, seen: 0 },
    { id: 18, word: "hesitate", meaning: "躊躇する", phrase: "Don't hesitate to ask for help.", accuracy: 0, seen: 0 },
    { id: 19, word: "illustrate", meaning: "説明する / 図示する", phrase: "The graph illustrates the trend.", accuracy: 0, seen: 0 },
    { id: 20, word: "justify", meaning: "正当化する", phrase: "Can you justify your decision?", accuracy: 0, seen: 0 },
  ],
  pre2plus: [
    { id: 21, word: "abolish", meaning: "廃止する", phrase: "The law was abolished last year.", accuracy: 0, seen: 0 },
    { id: 22, word: "ambiguous", meaning: "あいまいな", phrase: "The instructions were ambiguous.", accuracy: 0, seen: 0 },
    { id: 23, word: "contradict", meaning: "矛盾する", phrase: "His actions contradict his words.", accuracy: 0, seen: 0 },
    { id: 24, word: "dedicate", meaning: "捧げる", phrase: "She dedicated her life to research.", accuracy: 0, seen: 0 },
    { id: 25, word: "eloquent", meaning: "雄弁な", phrase: "He gave an eloquent speech.", accuracy: 0, seen: 0 },
    { id: 26, word: "fluctuate", meaning: "変動する", phrase: "Prices fluctuate with the market.", accuracy: 0, seen: 0 },
    { id: 27, word: "guarantee", meaning: "保証する", phrase: "I cannot guarantee the results.", accuracy: 0, seen: 0 },
    { id: 28, word: "hypothesis", meaning: "仮説", phrase: "The hypothesis was proven correct.", accuracy: 0, seen: 0 },
    { id: 29, word: "implication", meaning: "含意、影響", phrase: "The implications are far-reaching.", accuracy: 0, seen: 0 },
    { id: 30, word: "legitimate", meaning: "正当な", phrase: "Is this a legitimate business?", accuracy: 0, seen: 0 },
  ],
  grade2: [
    { id: 31, word: "acquiesce", meaning: "黙認する", phrase: "He acquiesced to the demands.", accuracy: 0, seen: 0 },
    { id: 32, word: "benevolent", meaning: "慈悲深い", phrase: "A benevolent leader cares for all.", accuracy: 0, seen: 0 },
    { id: 33, word: "circumvent", meaning: "回避する", phrase: "They tried to circumvent the law.", accuracy: 0, seen: 0 },
    { id: 34, word: "disparate", meaning: "全く異なる", phrase: "The two groups held disparate views.", accuracy: 0, seen: 0 },
    { id: 35, word: "exacerbate", meaning: "悪化させる", phrase: "Stress can exacerbate the condition.", accuracy: 0, seen: 0 },
    { id: 36, word: "formidable", meaning: "手ごわい、すごい", phrase: "She is a formidable opponent.", accuracy: 0, seen: 0 },
    { id: 37, word: "gregarious", meaning: "社交的な", phrase: "He is known for being gregarious.", accuracy: 0, seen: 0 },
    { id: 38, word: "haphazard", meaning: "行き当たりばったりの", phrase: "The work was done in a haphazard way.", accuracy: 0, seen: 0 },
    { id: 39, word: "inevitable", meaning: "避けられない", phrase: "Change is inevitable.", accuracy: 0, seen: 0 },
    { id: 40, word: "jeopardize", meaning: "危険にさらす", phrase: "Don't jeopardize your career.", accuracy: 0, seen: 0 },
  ],
};

const GRADE_INFO = {
  grade3: { label: "Grade 3", jp: "3級", color: "#4CAF50", emoji: "🌱" },
  pre2: { label: "Pre-2", jp: "準2級", color: "#2196F3", emoji: "📘" },
  pre2plus: { label: "Pre-2+", jp: "準2級+", color: "#9C27B0", emoji: "⚡" },
  grade2: { label: "Grade 2", jp: "2級", color: "#FF5722", emoji: "🏆" },
};

// ─── Oren States ─────────────────────────────────────────────────────────────
const OREN_STATES = [
  { level: 0, name: "Sprout", emoji: "🌱", label: "芽生え", xpNeeded: 0 },
  { level: 1, name: "Baby Orange", emoji: "🟠", label: "オレンジの赤ちゃん", xpNeeded: 50 },
  { level: 2, name: "Growing", emoji: "🍊", label: "成長中", xpNeeded: 150 },
  { level: 3, name: "Bright", emoji: "✨🍊", label: "輝き", xpNeeded: 300 },
  { level: 4, name: "King Oren", emoji: "👑🍊", label: "王様オレン", xpNeeded: 500 },
];

// ─── Utility Functions ────────────────────────────────────────────────────────
function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function getWrongOptions(correct, allWords, count = 3) {
  const others = allWords.filter((w) => w.word !== correct.word);
  return shuffle(others).slice(0, count).map((w) => w.meaning);
}

function speak(text) {
  if ("speechSynthesis" in window) {
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = "en-US";
    utt.rate = 0.85;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utt);
  }
}

// ─── Components ───────────────────────────────────────────────────────────────

function OrenCharacter({ state, isShriveled, animate }) {
  const stateInfo = OREN_STATES[state] || OREN_STATES[0];

  return (
    <motion.div
      className="flex flex-col items-center gap-2"
      animate={animate ? { scale: [1, 1.3, 0.9, 1.15, 1], rotate: [0, -8, 8, -4, 0] } : {}}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="relative select-none"
        animate={isShriveled ? { scale: [1, 0.95, 1] } : { y: [0, -6, 0] }}
        transition={isShriveled ? { repeat: Infinity, duration: 2 } : { repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
      >
        <div className={`text-7xl ${isShriveled ? "opacity-60 grayscale" : ""}`}>
          {stateInfo.emoji}
        </div>
        {isShriveled && (
          <div className="absolute -top-2 -right-2 text-xl">💤</div>
        )}
        {!isShriveled && state >= 4 && (
          <motion.div
            className="absolute -inset-4 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(255,200,0,0.3) 0%, transparent 70%)" }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          />
        )}
      </motion.div>
      <div className="text-center">
        <div className="text-sm font-bold text-orange-700">{stateInfo.name}</div>
        <div className="text-xs text-orange-500">{stateInfo.label}</div>
      </div>
    </motion.div>
  );
}

function XPBar({ xp, level }) {
  const current = OREN_STATES[level];
  const next = OREN_STATES[Math.min(level + 1, OREN_STATES.length - 1)];
  const progress = level >= OREN_STATES.length - 1
    ? 100
    : ((xp - current.xpNeeded) / (next.xpNeeded - current.xpNeeded)) * 100;

  return (
    <div className="w-full">
      <div className="flex justify-between text-xs text-orange-600 mb-1">
        <span>XP: {xp}</span>
        <span>{level < OREN_STATES.length - 1 ? `Next: ${next.xpNeeded}` : "MAX!"}</span>
      </div>
      <div className="h-3 bg-orange-100 rounded-full overflow-hidden border border-orange-200">
        <motion.div
          className="h-full rounded-full"
          style={{ background: "linear-gradient(90deg, #FF8C00, #FFB347)" }}
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(100, progress)}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

function GradeSelector({ onSelect, stats }) {
  return (
    <div className="grid grid-cols-2 gap-3 w-full">
      {Object.entries(GRADE_INFO).map(([key, info]) => {
        const gradeStats = stats[key] || { correct: 0, total: 0 };
        const pct = gradeStats.total ? Math.round((gradeStats.correct / gradeStats.total) * 100) : 0;
        return (
          <motion.button
            key={key}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelect(key)}
            className="relative flex flex-col items-center gap-1 p-4 rounded-2xl border-2 text-center overflow-hidden"
            style={{
              borderColor: info.color,
              background: `linear-gradient(135deg, ${info.color}18, ${info.color}08)`,
            }}
          >
            <span className="text-3xl">{info.emoji}</span>
            <span className="font-black text-sm" style={{ color: info.color }}>{info.label}</span>
            <span className="text-xs text-gray-500">{info.jp}</span>
            {gradeStats.total > 0 && (
              <div className="mt-1 text-xs font-bold" style={{ color: info.color }}>
                {pct}% ✓
              </div>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}

function QuizCard({ word, allWords, onCorrect, onWrong, mode }) {
  const [selected, setSelected] = useState(null);
  const [options, setOptions] = useState([]);
  const [fillInput, setFillInput] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const dragRef = useRef(null);
  const startX = useRef(0);

  useEffect(() => {
    const wrongs = getWrongOptions(word, allWords);
    const opts = shuffle([word.meaning, ...wrongs]);
    setOptions(opts);
    setSelected(null);
    setFillInput("");
    setSubmitted(false);
    speak(word.word);
  }, [word]);

  const handleSelect = (opt) => {
    if (selected) return;
    setSelected(opt);
    const correct = opt === word.meaning;
    setTimeout(() => {
      correct ? onCorrect() : onWrong();
    }, 700);
  };

  const handleFillSubmit = () => {
    if (submitted) return;
    setSubmitted(true);
    const correct = fillInput.trim().toLowerCase() === word.word.toLowerCase();
    setTimeout(() => {
      correct ? onCorrect() : onWrong();
    }, 700);
  };

  const handleDragStart = (e) => {
    startX.current = e.touches ? e.touches[0].clientX : e.clientX;
  };
  const handleDragEnd = (e) => {
    const endX = e.changedTouches ? e.changedTouches[0].clientX : e.clientX;
    if (endX - startX.current > 80) onCorrect();
    else if (startX.current - endX > 80) onWrong();
  };

  return (
    <motion.div
      ref={dragRef}
      className="w-full bg-white rounded-3xl shadow-xl p-6 border border-orange-100"
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -30, scale: 0.95 }}
      onTouchStart={handleDragStart}
      onTouchEnd={handleDragEnd}
      onMouseDown={handleDragStart}
      onMouseUp={handleDragEnd}
    >
      {/* Word */}
      <div className="text-center mb-4">
        <motion.div
          className="text-4xl font-black text-gray-800 mb-1"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
        >
          {word.word}
        </motion.div>
        <button
          onClick={() => speak(word.word)}
          className="text-orange-400 hover:text-orange-600 text-xl"
          title="発音を聞く"
        >
          🔊
        </button>
        <div className="text-sm text-gray-400 mt-2 italic px-2">
          "{word.phrase.replace(word.word, "___")}"
        </div>
      </div>

      {/* Mode: Multiple Choice */}
      {mode === "mcq" && (
        <div className="grid grid-cols-2 gap-2 mt-4">
          {options.map((opt, i) => {
            const isCorrect = opt === word.meaning;
            const isSelected = selected === opt;
            let bg = "bg-orange-50 border-orange-200 text-gray-700";
            if (isSelected && isCorrect) bg = "bg-green-100 border-green-400 text-green-800";
            else if (isSelected && !isCorrect) bg = "bg-red-100 border-red-400 text-red-800";
            else if (selected && isCorrect) bg = "bg-green-50 border-green-300 text-green-700";

            return (
              <motion.button
                key={i}
                whileTap={{ scale: 0.96 }}
                onClick={() => handleSelect(opt)}
                className={`p-3 rounded-xl border-2 text-sm font-medium text-center transition-all ${bg}`}
              >
                {opt}
              </motion.button>
            );
          })}
        </div>
      )}

      {/* Mode: Fill in the blank */}
      {mode === "fill" && (
        <div className="mt-4 flex flex-col gap-3">
          <div className="text-sm text-gray-500 text-center">意味: <strong className="text-gray-700">{word.meaning}</strong></div>
          <input
            type="text"
            value={fillInput}
            onChange={(e) => setFillInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleFillSubmit()}
            placeholder="英単語を入力..."
            className={`w-full border-2 rounded-xl p-3 text-lg text-center font-bold outline-none transition-all ${
              submitted
                ? fillInput.trim().toLowerCase() === word.word.toLowerCase()
                  ? "border-green-400 bg-green-50 text-green-700"
                  : "border-red-400 bg-red-50 text-red-700"
                : "border-orange-200 focus:border-orange-400"
            }`}
          />
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleFillSubmit}
            className="w-full py-3 rounded-xl font-bold text-white"
            style={{ background: "linear-gradient(135deg, #FF8C00, #FF6600)" }}
          >
            確認する ✓
          </motion.button>
        </div>
      )}

      <div className="mt-4 text-center text-xs text-gray-300">← スワイプでスキップ →</div>
    </motion.div>
  );
}

function FeedbackBurst({ type }) {
  return (
    <AnimatePresence>
      {type && (
        <motion.div
          key={type}
          className="fixed inset-0 flex items-center justify-center pointer-events-none z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1.5, rotate: 10 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="text-8xl"
          >
            {type === "correct" ? "⭕" : "❌"}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}



// ─── Main App ─────────────────────────────────────────────────────────────────
export default function EikenApp() {
  const [screen, setScreen] = useState("dashboard"); // dashboard | gradeSelect | quiz | results
  const [selectedGrade, setSelectedGrade] = useState(null);
  const [quizMode, setQuizMode] = useState("mcq"); // mcq | fill
  const [wordList, setWordList] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [session, setSession] = useState({ correct: 0, wrong: 0, total: 0 });
  const [feedback, setFeedback] = useState(null);
  const [xp, setXp] = useState(0);
  const [orenLevel, setOrenLevel] = useState(0);
  const [streakDays, setStreakDays] = useState(3);
  const [isShriveled] = useState(false);
  const [levelUpAnim, setLevelUpAnim] = useState(false);
  const [gradeStats, setGradeStats] = useState({});
  const [sessionCount, setSessionCount] = useState(0);
  const [showInterstitial, setShowInterstitial] = useState(false);

  const currentWord = wordList[currentIndex];

  const startQuiz = (grade) => {
    setSelectedGrade(grade);
    const words = shuffle(VOCAB_DATA[grade]);
    setWordList(words.slice(0, 10));
    setCurrentIndex(0);
    setSession({ correct: 0, wrong: 0, total: 0 });
    setScreen("quiz");
    setSessionCount((c) => c + 1);
  };

  const handleCorrect = () => {
    setFeedback("correct");
    setTimeout(() => setFeedback(null), 600);
    const newXp = xp + 10;
    setXp(newXp);
    setSession((s) => ({ ...s, correct: s.correct + 1, total: s.total + 1 }));

    // Level up check
    const newLevel = OREN_STATES.findIndex((s, i) =>
      i === OREN_STATES.length - 1 || newXp < OREN_STATES[i + 1].xpNeeded
    );
    if (newLevel > orenLevel) {
      setOrenLevel(newLevel);
      setLevelUpAnim(true);
      setTimeout(() => setLevelUpAnim(false), 1000);
    }

    advance();
  };

  const handleWrong = () => {
    setFeedback("wrong");
    setTimeout(() => setFeedback(null), 600);
    setSession((s) => ({ ...s, wrong: s.wrong + 1, total: s.total + 1 }));
    advance();
  };

  const advance = () => {
    if (currentIndex >= wordList.length - 1) {
      // Session complete
      const nextCount = sessionCount;
      if (nextCount % 3 === 0) setShowInterstitial(true);
      setGradeStats((prev) => {
        const prev2 = prev[selectedGrade] || { correct: 0, total: 0 };
        return {
          ...prev,
          [selectedGrade]: {
            correct: prev2.correct + session.correct + 1,
            total: prev2.total + session.total + 1,
          },
        };
      });
      setTimeout(() => setScreen("results"), 300);
    } else {
      setCurrentIndex((i) => i + 1);
    }
  };

  // ── Dashboard ──
  if (screen === "dashboard") {
    return (
      <div
        className="min-h-screen flex flex-col items-center px-4 py-8 relative overflow-hidden"
        style={{ background: "linear-gradient(160deg, #FFF8F0 0%, #FFE8C8 100%)" }}
      >
        {/* Decorative background circles */}
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-20 pointer-events-none"
          style={{ background: "radial-gradient(circle, #FF8C00, transparent)", transform: "translate(30%, -30%)" }} />
        <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-10 pointer-events-none"
          style={{ background: "radial-gradient(circle, #FF6600, transparent)", transform: "translate(-30%, 30%)" }} />

        {/* Header */}
        <motion.div
          className="w-full max-w-sm"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl font-black" style={{ color: "#FF6600" }}>
                英検 <span className="text-orange-400">Vocab</span>
              </h1>
              <p className="text-xs text-orange-400">10年分の頻出単語</p>
            </div>
            <div className="flex items-center gap-1 bg-white rounded-full px-3 py-1 shadow-sm border border-orange-100">
              <span>🔥</span>
              <span className="text-sm font-bold text-orange-600">{streakDays}日連続</span>
            </div>
          </div>
        </motion.div>

        {/* Oren */}
        <motion.div
          className="w-full max-w-sm flex flex-col items-center bg-white rounded-3xl shadow-lg p-6 mb-4 border border-orange-100"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        >
          <OrenCharacter state={orenLevel} isShriveled={isShriveled} animate={levelUpAnim} />
          <div className="w-full mt-4">
            <XPBar xp={xp} level={orenLevel} />
          </div>
          {isShriveled && (
            <p className="text-xs text-red-400 mt-2 text-center">今日勉強してオレンを元気にしよう！</p>
          )}
        </motion.div>

        {/* Stats row */}
        <motion.div
          className="w-full max-w-sm grid grid-cols-3 gap-2 mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {[
            { label: "単語数", value: Object.values(gradeStats).reduce((a, b) => a + b.total, 0), icon: "📚" },
            { label: "正解率", value: (() => {
              const all = Object.values(gradeStats);
              const total = all.reduce((a, b) => a + b.total, 0);
              const correct = all.reduce((a, b) => a + b.correct, 0);
              return total ? `${Math.round((correct / total) * 100)}%` : "-";
            })(), icon: "✅" },
            { label: "レベル", value: OREN_STATES[orenLevel].name, icon: "⭐" },
          ].map((s, i) => (
            <div key={i} className="bg-white rounded-2xl p-3 text-center shadow-sm border border-orange-50">
              <div className="text-lg">{s.icon}</div>
              <div className="text-lg font-black text-gray-800">{s.value}</div>
              <div className="text-xs text-gray-400">{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Mode toggle */}
        <motion.div
          className="w-full max-w-sm flex bg-white rounded-2xl p-1 border border-orange-100 shadow-sm mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
        >
          {[["mcq", "4択問題"], ["fill", "穴埋め"]].map(([m, label]) => (
            <button
              key={m}
              onClick={() => setQuizMode(m)}
              className={`flex-1 py-2 rounded-xl text-sm font-bold transition-all ${
                quizMode === m ? "text-white shadow" : "text-gray-400"
              }`}
              style={quizMode === m ? { background: "linear-gradient(135deg, #FF8C00, #FF6600)" } : {}}
            >
              {label}
            </button>
          ))}
        </motion.div>

        {/* Start button */}
        <motion.button
          className="w-full max-w-sm py-4 rounded-2xl font-black text-white text-xl shadow-lg mb-4"
          style={{ background: "linear-gradient(135deg, #FF8C00 0%, #FF5500 100%)" }}
          whileHover={{ scale: 1.03, boxShadow: "0 8px 30px rgba(255,140,0,0.4)" }}
          whileTap={{ scale: 0.97 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          onClick={() => setScreen("gradeSelect")}
        >
          🚀 学習スタート！
        </motion.button>


      </div>
    );
  }

  // ── Grade Select ──
  if (screen === "gradeSelect") {
    return (
      <div
        className="min-h-screen flex flex-col items-center px-4 py-8"
        style={{ background: "linear-gradient(160deg, #FFF8F0 0%, #FFE8C8 100%)" }}
      >
        <div className="w-full max-w-sm">
          <div className="flex items-center gap-2 mb-6">
            <button onClick={() => setScreen("dashboard")} className="text-orange-400 hover:text-orange-600 text-2xl">←</button>
            <h2 className="text-xl font-black text-gray-700">級を選んでください</h2>
          </div>

          <div className="bg-white rounded-3xl p-4 shadow-lg mb-4 border border-orange-50">
            <div className="text-center mb-3">
              <OrenCharacter state={orenLevel} isShriveled={false} animate={false} />
              <p className="text-sm text-orange-500 mt-1">どの級に挑戦する？</p>
            </div>
            <GradeSelector
              onSelect={(grade) => {
                setQuizMode(quizMode);
                startQuiz(grade);
              }}
              stats={gradeStats}
            />
          </div>

          <div className="text-center text-xs text-gray-400">
            モード: {quizMode === "mcq" ? "4択問題" : "穴埋め問題"}
          </div>
        </div>
      </div>
    );
  }

  // ── Quiz ──
  if (screen === "quiz" && currentWord) {
    const progress = ((currentIndex) / wordList.length) * 100;

    return (
      <div
        className="min-h-screen flex flex-col items-center px-4 py-6"
        style={{ background: "linear-gradient(160deg, #FFF8F0 0%, #FFE8C8 100%)" }}
      >
        <FeedbackBurst type={feedback} />

        <div className="w-full max-w-sm">
          {/* Header */}
          <div className="flex items-center gap-3 mb-4">
            <button onClick={() => setScreen("dashboard")} className="text-orange-400 text-xl">✕</button>
            <div className="flex-1 h-3 bg-orange-100 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: "linear-gradient(90deg, #FF8C00, #FFB347)" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
            <span className="text-sm font-bold text-orange-600">{currentIndex + 1}/{wordList.length}</span>
          </div>

          {/* Score chips */}
          <div className="flex gap-2 mb-4">
            <div className="flex items-center gap-1 bg-green-100 rounded-full px-3 py-1 text-sm font-bold text-green-700">
              ✅ {session.correct}
            </div>
            <div className="flex items-center gap-1 bg-red-100 rounded-full px-3 py-1 text-sm font-bold text-red-600">
              ❌ {session.wrong}
            </div>
            <div className="ml-auto flex items-center gap-1 bg-orange-100 rounded-full px-3 py-1 text-sm font-bold text-orange-700">
              ⭐ +{session.correct * 10} XP
            </div>
          </div>

          <AnimatePresence mode="wait">
            <QuizCard
              key={currentIndex}
              word={currentWord}
              allWords={wordList}
              onCorrect={handleCorrect}
              onWrong={handleWrong}
              mode={quizMode}
            />
          </AnimatePresence>

        </div>
      </div>
    );
  }

  // ── Results ──
  if (screen === "results") {
    const pct = session.total ? Math.round((session.correct / session.total) * 100) : 0;
    const grade = GRADE_INFO[selectedGrade];

    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center px-4 py-8"
        style={{ background: "linear-gradient(160deg, #FFF8F0 0%, #FFE8C8 100%)" }}
      >
        {showInterstitial && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="bg-white rounded-3xl p-8 m-6 text-center shadow-2xl">
              <div className="text-4xl mb-3">📢</div>
              <p className="font-bold text-gray-700 mb-1">AdMob Interstitial</p>
              <p className="text-xs text-gray-400 mb-4">Full-screen ad placeholder</p>
              <button
                onClick={() => setShowInterstitial(false)}
                className="px-6 py-2 rounded-xl text-white font-bold"
                style={{ background: "#FF8C00" }}
              >
                閉じる
              </button>
            </div>
          </motion.div>
        )}

        <div className="w-full max-w-sm">
          <motion.div
            className="bg-white rounded-3xl shadow-xl p-6 text-center mb-4 border border-orange-100"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <div className="text-5xl mb-2">{pct >= 80 ? "🎉" : pct >= 50 ? "👍" : "💪"}</div>
            <h2 className="text-2xl font-black text-gray-800 mb-1">セッション完了！</h2>
            <div className="text-sm mb-4" style={{ color: grade?.color }}>{grade?.label} {grade?.jp}</div>

            <div
              className="text-6xl font-black mb-4"
              style={{ color: pct >= 80 ? "#4CAF50" : pct >= 50 ? "#FF8C00" : "#F44336" }}
            >
              {pct}%
            </div>

            <div className="grid grid-cols-3 gap-3 mb-4">
              {[
                { label: "正解", value: session.correct, color: "text-green-600", bg: "bg-green-50" },
                { label: "不正解", value: session.wrong, color: "text-red-500", bg: "bg-red-50" },
                { label: "獲得XP", value: `+${session.correct * 10}`, color: "text-orange-600", bg: "bg-orange-50" },
              ].map((s, i) => (
                <div key={i} className={`${s.bg} rounded-2xl p-3`}>
                  <div className={`text-xl font-black ${s.color}`}>{s.value}</div>
                  <div className="text-xs text-gray-500">{s.label}</div>
                </div>
              ))}
            </div>

            <OrenCharacter state={orenLevel} isShriveled={false} animate={pct >= 80} />
          </motion.div>

          <div className="flex gap-3">
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={() => startQuiz(selectedGrade)}
              className="flex-1 py-3 rounded-2xl font-bold text-white"
              style={{ background: "linear-gradient(135deg, #FF8C00, #FF5500)" }}
            >
              もう一度 🔄
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={() => setScreen("dashboard")}
              className="flex-1 py-3 rounded-2xl font-bold bg-white border-2 border-orange-200 text-orange-600"
            >
              ホームへ 🏠
            </motion.button>
          </div>

        </div>
      </div>
    );
  }

  return null;
}
